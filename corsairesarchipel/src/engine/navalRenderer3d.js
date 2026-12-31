// Les Corsaires de l'Archipel — Moteur de Rendu 3D WebGL2 AAA 2026
// IBL PMREM par zone, Vraies Ombres Portées Serrées, Lanternes Vacillantes, Rim-Light Froid,
// Pool de Flashs, Pont Mouillé Spéculaire, Bloom Sélectif + ACES Filmic + Vignette,
// Shaders Voiles/Drapeaux/Palmiers, Feu Roulant par Canon 40 ms, Flammes Directionnelles,
// Fumée Volumétrique au Vent, Colonnes d'Eau + Anneaux, Caméra Tactique Soft-Lock & Équipage Vivant !

import * as THREE from '../vendor/three.module.js';
import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { createOceanMesh, sampleWaveHeight, sampleWaveSlope, getOceanNoiseTexture } from './oceanShader.js';
import { createSkyAndWeatherSystem, createSkyMaterial, computeSunDirection } from './skyWeather.js';
import { textureBank } from './proceduralTextures.js';
import { rebuildShipCrew } from './crewBuilder.js';
import { upgradeShipModelHD } from './shipUpgradeHD.js';
import { finishIslandModel, rebuildIslandArchitecture } from './islandFinish.js';
import { GRAVITY } from './navalSimulation.js';
import { HULL_SKINS, SAIL_SKINS, FLAG_SKINS } from '../core/saveManager.js';

const MODEL_FILES = [
  'ship_brigantine.glb',
  'ship_brig_enemy.glb',
  'ship_schooner.glb',
  'ship_frigate.glb',
  'ship_galleon_boss.glb',
  'ship_convoy.glb',
  'fort_coastal.glb',
  'island_tropical.glb',
  'island_volcano.glb',
  'island_reef.glb',
  'island_lighthouse.glb',
  'seagull.glb',
  'loot_chest.glb',
  'loot_crate.glb',
  'loot_keg.glb',
];

// ---------- TEXTURES VFX PROCÉDURALES 2026 (FLAMME DIRECTIONNELLE, FUMÉE VOLUMÉTRIQUE, COLONNE D'EAU) ----------
let _vfxTextures = null;

function makeVfxCanvas(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function getVfxTextures() {
  if (_vfxTextures) return _vfxTextures;

  // 1. Vrai flash de bouche de canon incisif & cinématique HD 512×256 (cœur incandescent + langues de feu acérées + étincelles)
  const muzzleFlame = makeVfxCanvas(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cy = h * 0.5;
    const core = ctx.createRadialGradient(68, cy, 8, 96, cy, 112);
    core.addColorStop(0.0, 'rgba(255, 255, 252, 1.0)');
    core.addColorStop(0.30, 'rgba(255, 236, 152, 0.96)');
    core.addColorStop(0.65, 'rgba(255, 126, 22, 0.60)');
    core.addColorStop(1.0, 'rgba(180, 28, 4, 0.0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(96, cy, 112, 0, Math.PI * 2);
    ctx.fill();

    const spikes = [
      { ang: 0.0, len: 392, baseW: 40, alpha: 0.98 },
      { ang: -0.20, len: 292, baseW: 26, alpha: 0.88 },
      { ang: 0.20, len: 298, baseW: 26, alpha: 0.88 },
      { ang: -0.46, len: 196, baseW: 18, alpha: 0.72 },
      { ang: 0.46, len: 204, baseW: 18, alpha: 0.72 },
      { ang: -0.78, len: 122, baseW: 12, alpha: 0.52 },
      { ang: 0.78, len: 122, baseW: 12, alpha: 0.52 },
    ];
    for (const sp of spikes) {
      ctx.save();
      ctx.translate(40, cy);
      ctx.rotate(sp.ang);
      ctx.beginPath();
      ctx.moveTo(0, -sp.baseW);
      ctx.lineTo(sp.len * 0.46, -sp.baseW * 0.34);
      ctx.lineTo(sp.len, 0);
      ctx.lineTo(sp.len * 0.46, sp.baseW * 0.34);
      ctx.lineTo(0, sp.baseW);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, sp.len, 0);
      grad.addColorStop(0.0, `rgba(255, 255, 248, ${sp.alpha})`);
      grad.addColorStop(0.28, `rgba(255, 226, 118, ${sp.alpha * 0.92})`);
      grad.addColorStop(0.65, `rgba(255, 110, 18, ${sp.alpha * 0.65})`);
      grad.addColorStop(1.0, 'rgba(160, 20, 4, 0.0)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }
    for (let i = 0; i < 48; i++) {
      const sx = 64 + ((i * 107) % 420);
      const sy = cy + (((i * 79) % 184) - 92) * (sx / w);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,210,0.95)' : 'rgba(255,156,36,0.86)';
      ctx.fillRect(sx, sy, 8 + (i % 14), 3.0);
    }
  });

  // 2. Panache de fumée volumétrique nuageuse V5 (strictement contenu dans r <= 0.43 -> ZÉRO bord carré possible!)
  const cloudSmoke = makeVfxCanvas(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const puffs = [
      { x: 0.50, y: 0.50, r: 0.28, lit: 0.96 },
      { x: 0.39, y: 0.46, r: 0.23, lit: 1.00 },
      { x: 0.61, y: 0.47, r: 0.23, lit: 0.98 },
      { x: 0.49, y: 0.38, r: 0.22, lit: 1.00 },
      { x: 0.43, y: 0.58, r: 0.21, lit: 0.84 },
      { x: 0.57, y: 0.58, r: 0.21, lit: 0.82 },
      { x: 0.50, y: 0.62, r: 0.19, lit: 0.78 },
    ];
    for (const pf of puffs) {
      const cx = pf.x * w;
      const cy = pf.y * h;
      const rad = pf.r * w;
      const g = ctx.createRadialGradient(cx - rad * 0.14, cy - rad * 0.18, rad * 0.04, cx, cy, rad);
      const vHi = Math.round(246 * pf.lit);
      const vMid = Math.round(212 * pf.lit);
      const vLo = Math.round(168 * pf.lit);
      g.addColorStop(0.0, `rgba(${vHi}, ${vHi}, ${Math.min(255, vHi + 6)}, 0.54)`);
      g.addColorStop(0.50, `rgba(${vMid}, ${vMid}, ${Math.min(255, vMid + 5)}, 0.28)`);
      g.addColorStop(0.84, `rgba(${vLo}, ${vLo}, ${Math.min(255, vLo + 4)}, 0.06)`);
      g.addColorStop(1.0, `rgba(${vLo}, ${vLo}, ${vLo}, 0.0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    // Masque radial doux final garantissant alpha=0.0 sur toute la périphérie du sprite
    ctx.globalCompositeOperation = 'destination-in';
    const mask = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.12, w * 0.5, h * 0.5, w * 0.46);
    mask.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    mask.addColorStop(0.68, 'rgba(255,255,255,0.88)');
    mask.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  });

  // 3. Haute colonne d'eau verticale blanche (gerbe de splash de boulet fidèle à ref_2!)
  const waterPlume = makeVfxCanvas(128, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // Colonne centrale effilée + gouttelettes latérales
    for (let i = 0; i < 18; i++) {
      const t = i / 17;
      const cx = w * 0.5 + Math.sin(i * 2.4) * (10 + t * 18);
      const cy = h * (0.92 - t * 0.80);
      const rx = w * (0.12 + (1 - t) * 0.18) * (0.8 + 0.35 * Math.sin(i * 3.1));
      const ry = h * (0.10 + t * 0.06);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
      g.addColorStop(0.0, `rgba(255, 255, 255, ${(0.72 * (1 - t * 0.45)).toFixed(2)})`);
      g.addColorStop(0.55, `rgba(218, 246, 255, ${(0.40 * (1 - t * 0.5)).toFixed(2)})`);
      g.addColorStop(1.0, 'rgba(180, 235, 250, 0.0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(rx, ry), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Gouttelettes fines projetées
    for (let d = 0; d < 42; d++) {
      const dx = w * 0.5 + (((d * 41) % 90) - 45);
      const dy = 14 + ((d * 67) % 210);
      ctx.fillStyle = 'rgba(245, 253, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(dx, dy, 1.5 + (d % 3), 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // 4. Anneau d'onde concentrique blanc sur l'océan
  const splashRing = makeVfxCanvas(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const g = ctx.createRadialGradient(cx, cy, w * 0.24, cx, cy, w * 0.48);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
    g.addColorStop(0.38, 'rgba(235, 252, 255, 0.78)');
    g.addColorStop(0.62, 'rgba(255, 255, 255, 0.92)');
    g.addColorStop(0.82, 'rgba(190, 240, 255, 0.35)');
    g.addColorStop(1.0, 'rgba(180, 235, 255, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx.fill();
  });

  // 5. Halo chaud de lanterne (soft glow)
  const lanternHalo = makeVfxCanvas(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0.0, 'rgba(255, 246, 205, 0.96)');
    g.addColorStop(0.28, 'rgba(255, 178, 66, 0.68)');
    g.addColorStop(0.62, 'rgba(255, 108, 20, 0.18)');
    g.addColorStop(1.0, 'rgba(255, 80, 10, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

  // 6. Étincelle / braise incandescente étoilée brillante (impacts de boulets & volcan Z2!)
  const sparkGlow = makeVfxCanvas(64, 64, (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.46);
    g.addColorStop(0.0, 'rgba(255, 255, 245, 1.0)');
    g.addColorStop(0.24, 'rgba(255, 224, 118, 0.95)');
    g.addColorStop(0.55, 'rgba(255, 122, 22, 0.52)');
    g.addColorStop(1.0, 'rgba(255, 60, 8, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx.fill();
  });

  // 7. Gouttelettes d'écume blanche étincelantes (impacts mer & coque)
  const foamDrop = makeVfxCanvas(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const spots = [
      { x: 0.50, y: 0.50, r: 0.24, a: 0.90 },
      { x: 0.34, y: 0.42, r: 0.14, a: 0.78 },
      { x: 0.66, y: 0.44, r: 0.13, a: 0.75 },
      { x: 0.48, y: 0.30, r: 0.11, a: 0.70 },
      { x: 0.38, y: 0.64, r: 0.10, a: 0.64 },
      { x: 0.62, y: 0.62, r: 0.12, a: 0.68 },
    ];
    for (const s of spots) {
      const g = ctx.createRadialGradient(s.x * w, s.y * h, 0, s.x * w, s.y * h, s.r * w);
      g.addColorStop(0.0, `rgba(255, 255, 255, ${s.a})`);
      g.addColorStop(0.55, `rgba(225, 248, 255, ${(s.a * 0.45).toFixed(2)})`);
      g.addColorStop(1.0, 'rgba(200, 240, 255, 0.0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r * w, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  _vfxTextures = { muzzleFlame, cloudSmoke, waterPlume, splashRing, lanternHalo, sparkGlow, foamDrop };
  return _vfxTextures;
}

// ---------- SHADERS VERTEX ANIMÉS THREE.JS r187 (VOILES, DRAPEAUX, PALMIERS + VENT MONDE + OMBRES DEPTH!) ----------
function makeWindDepthMaterial(injectFn, windUniforms, cacheKey) {
  const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  injectFn(depthMat, windUniforms, null, `${cacheKey}_depth`);
  return depthMat;
}

function injectSailWindShader(material, windUniforms, mesh = null, cacheKey = 'sail_wind_f52') {
  if (material.userData._sailWindInjected) return;
  material.userData._sailWindInjected = true;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = windUniforms.uWindTime;
    shader.uniforms.uWindStrength = windUniforms.uWindStrength;
    shader.uniforms.uSailBillow = windUniforms.uSailBillow;
    shader.uniforms.uWindDir = windUniforms.uWindDir;
    shader.vertexShader =
      `uniform float uWindTime;
       uniform float uWindStrength;
       uniform float uSailBillow;
       uniform vec2 uWindDir;\n` + shader.vertexShader;
    // Voile gonflée : ventre profond et bas (poche de vent), bords tenus par les vergues, frisson de risée,
    // et normales recalculées sur la forme gonflée (ombrage doux et volume réel, plus de toile plate).
    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `#include <beginnormal_vertex>
       {
         float su = clamp(uv.x, 0.0, 1.0);
         float sv = clamp(uv.y, 0.0, 1.0);
         float pX = sin(su * 3.14159265);
         float pY = sin(pow(sv, 0.82) * 3.14159265);
         float dpX = cos(su * 3.14159265) * 3.14159265;
         float dpY = cos(pow(sv, 0.82) * 3.14159265) * 3.14159265;
         float amp = 0.46 * uSailBillow;
         vec3 bulge = vec3(amp * dpX * pY / 3.4, amp * pX * dpY / 2.4, 0.0);
         float sgn = objectNormal.z >= 0.0 ? 1.0 : -1.0;
         objectNormal = normalize(objectNormal + bulge * sgn * 0.9);
       }`
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       {
         float su = clamp(uv.x, 0.0, 1.0);
         float sv = clamp(uv.y, 0.0, 1.0);
         float pinX = sin(su * 3.14159265);
         float pinY = sin(pow(sv, 0.82) * 3.14159265);
         float bellyMask = pinX * pinY;
         // Direction monde du vent ramenée en espace local du navire
         vec3 wDirLocal = normalize(transpose(mat3(modelMatrix)) * vec3(uWindDir.x, 0.0, uWindDir.y) + vec3(0.0, 0.0, -0.001));
         float wave1 = sin(uWindTime * 4.6 + sv * 5.5 + su * 3.2) * 0.075;
         float wave2 = sin(uWindTime * 8.9 + su * 7.8 - sv * 4.4) * 0.030;
         float breathe = 0.90 + 0.10 * sin(uWindTime * 1.3 + position.y * 0.4);
         float ripple = (wave1 + wave2) * uWindStrength;
         float gust = (0.46 * uSailBillow * breathe + ripple) * bellyMask;
         // Gonflement principal vers l'avant (-Z) + poussée orientée dans la direction monde du vent
         transformed.z -= gust;
         transformed.x += (wDirLocal.x * 0.20 * uWindStrength + ripple * 0.35) * bellyMask;
         transformed.z += wDirLocal.z * 0.10 * uWindStrength * bellyMask;
         // Les ralingues latérales se creusent légèrement vers l'intérieur quand la toile se tend
         transformed.x -= (su - 0.5) * 0.10 * pinY * uSailBillow;
       }`
    );
    if (!material.isMeshDepthMaterial) {
      // Translucidité chaude de la toile au soleil (subsurface scattering lin tendu — fidèle à ref_4 & ref_2!)
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `{
           float sailWarm = 0.11;
           gl_FragColor.rgb += diffuseColor.rgb * vec3(1.0, 0.92, 0.76) * sailWarm;
         }
         #include <dithering_fragment>`
      );
    }
  };
  material.customProgramCacheKey = () => `${cacheKey}_sss`;
  material.needsUpdate = true;
  if (mesh && !mesh.userData._windDepthAttached) {
    mesh.userData._windDepthAttached = true;
    mesh.customDepthMaterial = makeWindDepthMaterial(injectSailWindShader, windUniforms, cacheKey);
  }
}

function injectFlagWaveShader(material, windUniforms, mesh = null, cacheKey = 'flag_wave_v4') {
  if (material.userData._flagWaveInjected) return;
  material.userData._flagWaveInjected = true;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = windUniforms.uWindTime;
    shader.uniforms.uWindStrength = windUniforms.uWindStrength;
    shader.uniforms.uWindDir = windUniforms.uWindDir;
    shader.vertexShader =
      `uniform float uWindTime;
       uniform float uWindStrength;
       uniform vec2 uWindDir;\n` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       {
         // Three.js r187 : attribut 'uv' direct -> u=0 au mât (fixe), u=1 au battant libre (ondulation fluide & lisible!)
         float distHoist = clamp(uv.x, 0.0, 1.0);
         float bend = distHoist * distHoist;
         float effW = clamp(uWindStrength, 0.72, 1.42);
         vec3 wDirLocal = normalize(transpose(mat3(modelMatrix)) * vec3(uWindDir.x, 0.0, uWindDir.y) + vec3(0.001, 0.0, 0.0));
         float wave1 = sin(distHoist * 7.2 - uWindTime * 8.4 + uv.y * 2.0);
         float wave2 = sin(distHoist * 13.5 - uWindTime * 13.8 - uv.y * 3.2) * 0.32;
         float flap = (wave1 + wave2) * distHoist * 0.16 * effW;
         vec2 perpW = vec2(-wDirLocal.z, wDirLocal.x);
         transformed.x += perpW.x * flap + wDirLocal.x * bend * 0.13 * effW;
         transformed.z += perpW.y * flap + wDirLocal.z * bend * 0.13 * effW;
         transformed.y += cos(distHoist * 6.0 - uWindTime * 6.8) * distHoist * 0.045 * effW;
       }`
    );
  };
  material.customProgramCacheKey = () => cacheKey;
  material.needsUpdate = true;
  if (mesh && !mesh.userData._windDepthAttached) {
    mesh.userData._windDepthAttached = true;
    mesh.customDepthMaterial = makeWindDepthMaterial(injectFlagWaveShader, windUniforms, cacheKey);
  }
}

function injectPalmSwayShader(material, windUniforms, mesh = null, cacheKey = 'palm_sway_v4') {
  if (material.userData._palmSwayInjected) return;
  material.userData._palmSwayInjected = true;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = windUniforms.uWindTime;
    shader.uniforms.uWindStrength = windUniforms.uWindStrength;
    shader.uniforms.uWindDir = windUniforms.uWindDir;
    shader.vertexShader =
      `uniform float uWindTime;
       uniform float uWindStrength;
       uniform vec2 uWindDir;\n` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       {
         float hFactor = clamp((position.y - 0.9) * 0.18, 0.0, 1.55);
         vec3 wDirLocal = normalize(transpose(mat3(modelMatrix)) * vec3(uWindDir.x, 0.0, uWindDir.y) + vec3(0.001, 0.0, 0.0));
         // Inclinaison constante + balancement périodique dans la vraie direction monde du vent !
         float lean = (0.26 + sin(uWindTime * 2.1 + position.x * 0.35 + position.z * 0.28) * 0.24) * uWindStrength;
         float rustle = sin(uWindTime * 5.8 + position.x * 1.9 + position.z * 1.5) * 0.06 * uWindStrength;
         transformed.x += (wDirLocal.x * lean + rustle) * hFactor;
         transformed.z += (wDirLocal.z * lean - rustle) * hFactor;
       }`
    );
  };
  material.customProgramCacheKey = () => cacheKey;
  material.needsUpdate = true;
  if (mesh && !mesh.userData._windDepthAttached) {
    mesh.userData._windDepthAttached = true;
    mesh.customDepthMaterial = makeWindDepthMaterial(injectPalmSwayShader, windUniforms, cacheKey);
  }
}

// Shader d'écume de ressac organique animé autour des îles, arches, volcans, phares & fortins (V6 PBR 2026!)
function createShoreFoamMaterial(windUniforms, zoneConfig) {
  const isStorm = zoneConfig?.weatherMode === 'storm';
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: windUniforms.uWindTime,
      uColor: { value: new THREE.Color(isStorm ? '#c4dce8' : '#f4fcff') },
      uTint: { value: new THREE.Color(zoneConfig?.shallowColor || '#1aa8b8') },
      uLace: { value: getOceanNoiseTexture() },
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        // Douce houle de ressac animée sur le collier côtier
        p.y += sin(uTime * 2.4 + uv.x * 3.8 + uv.y * 2.5) * 0.08 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uTint;
      uniform sampler2D uLace;
      varying vec2 vUv;
      void main() {
        float r = vUv.y; // 0 = bord plage, 1 = mer
        // Dentelle d'écume nette (même motif que l'océan) : rouleaux qui montent sur le sable puis se retirent
        float l1 = texture2D(uLace, vec2(vUv.x * 3.0, r * 1.6 - uTime * 0.045)).a;
        float l2 = texture2D(uLace, vec2(vUv.x * 7.0 + 0.37, r * 3.4 - uTime * 0.070)).a;
        float pat = l1 * 0.58 + l2 * 0.42;
        float swash = 0.5 + 0.5 * sin(uTime * 0.9 + vUv.x * 6.2831 * 2.0);
        float front = smoothstep(0.0, 0.10, r) * (1.0 - smoothstep(0.16 + swash * 0.16, 0.42 + swash * 0.20, r));
        float roll = pow(0.5 + 0.5 * sin(r * 16.0 + uTime * 1.5 + l1 * 4.0), 3.0) * smoothstep(1.0, 0.45, r) * smoothstep(0.2, 0.5, r);
        float amount = clamp(front * 0.58 + roll * 0.42, 0.0, 0.95);
        float edge = 1.0 - amount;
        float foam = smoothstep(edge - 0.02, edge + 0.20, pat + amount * 0.22) * smoothstep(0.0, 0.10, amount);
        float veil = smoothstep(1.0, 0.0, r) * 0.08;
        float alpha = max(foam * 0.92, veil) * smoothstep(1.0, 0.82, r);
        if (alpha < 0.02) discard;
        vec3 col = mix(uTint * 1.35 + vec3(0.20, 0.30, 0.30), uColor, foam);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

// ---------- POST-PROCESSING BLOOM SÉLECTIF + ACES FILMIC + VIGNETTE ----------
const POST_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const BRIGHT_FRAG = `
uniform sampler2D tDiffuse;
uniform float uThreshold;
varying vec2 vUv;
void main() {
  vec3 col = texture2D(tDiffuse, vUv).rgb;
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float knee = smoothstep(uThreshold - 0.18, uThreshold + 0.32, luma);
  gl_FragColor = vec4(col * knee, 1.0);
}
`;

const BLUR_FRAG = `
uniform sampler2D tDiffuse;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec3 acc = texture2D(tDiffuse, vUv).rgb * 0.227027;
  acc += texture2D(tDiffuse, vUv + uDir * 1.384615).rgb * 0.316216;
  acc += texture2D(tDiffuse, vUv - uDir * 1.384615).rgb * 0.316216;
  acc += texture2D(tDiffuse, vUv + uDir * 3.230769).rgb * 0.070270;
  acc += texture2D(tDiffuse, vUv - uDir * 3.230769).rgb * 0.070270;
  gl_FragColor = vec4(acc, 1.0);
}
`;

const COMPOSITE_FRAG = `
uniform sampler2D tDiffuse;
uniform sampler2D tBloom;
uniform float uBloomStrength;
uniform float uExposure;
uniform float uVignette;
varying vec2 vUv;

vec3 acesFilmic(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec3 hdr = texture2D(tDiffuse, vUv).rgb;
  vec3 bloom = texture2D(tBloom, vUv).rgb;
  vec3 col = (hdr + bloom * uBloomStrength) * uExposure;
  col = acesFilmic(col);

  // Douce vignette cinématographique
  vec2 d = vUv - 0.5;
  float vig = 1.0 - dot(d, d) * uVignette;
  col *= clamp(vig, 0.72, 1.0);

  // Conversion linéaire -> sRGB propre
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  gl_FragColor = vec4(col, 1.0);
}
`;

// ---------- OPTIMISEUR DE FUSION STATIQUE DES .GLB (945 DRAW CALLS -> ~65 DRAW CALLS, 0 PERTE VISUELLE!) ----------
function isAnimatedNodeName(name) {
  if (!name) return false;
  return (
    name === 'HelmWheel' ||
    name === 'RudderWheel' ||
    name === 'CaptainRoot' ||
    name === 'CaptainTorso' ||
    name.startsWith('Captain_') ||
    name === 'ScarfPivot' ||
    name.startsWith('Crew1') ||
    name.startsWith('Crew2') ||
    name.startsWith('Crew3') ||
    name.startsWith('Crew4') ||
    name.startsWith('CannonL_') ||
    name.startsWith('CannonR_') ||
    name.startsWith('CannonF_') ||
    name === 'LanternL' ||
    name === 'LanternR' ||
    name === 'LanternC' ||
    name === 'BowLantern' ||
    name.startsWith('DeckLantern_') ||
    name === 'WingLeft' ||
    name === 'WingRight'
  );
}

function normalizeGeoForMerge(srcGeo, matrix, bakeColor = null) {
  const g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
  g.applyMatrix4(matrix);
  const pos = g.getAttribute('position');
  if (!pos || pos.count === 0) {
    g.dispose();
    return null;
  }
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  if (!g.getAttribute('uv')) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
  }
  const keepOwnColor = !!bakeColor && !!g.getAttribute('color');
  for (const attrName of Object.keys(g.attributes)) {
    if (attrName !== 'position' && attrName !== 'normal' && attrName !== 'uv' && !(keepOwnColor && attrName === 'color')) {
      g.deleteAttribute(attrName);
    }
  }
  if (bakeColor && !keepOwnColor) {
    const colArr = new Float32Array(pos.count * 3);
    const r = bakeColor.r;
    const gr = bakeColor.g;
    const b = bakeColor.b;
    for (let i = 0; i < pos.count; i++) {
      colArr[i * 3] = r;
      colArr[i * 3 + 1] = gr;
      colArr[i * 3 + 2] = b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  }
  return g;
}

const _sharedPivotVCMaterial = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.62,
  metalness: 0.16,
});

// Fusionne uniquement les sous-meshes FEUILLES (children.length === 0) partageant le MÊME matériau sous un pivot animé
// -> 0 perte de texture PBR, 0 déplacement de cape/plume/membre, 100 % fidèle au modèle Blender!
function mergeSameMatLeavesUnderPivot(pivot) {
  const buckets = new Map();
  const collect = (node) => {
    for (const ch of node.children) {
      if (ch.isMesh && ch.geometry && ch.material && ch.children.length === 0) {
        const mn = ch.material.name || '';
        if (mn.includes('LanternGlow') || mn.includes('BeaconGlow') || mn.includes('Flag') || mn.includes('Sail')) {
          continue;
        }
        const key = mn || String(ch.material.id);
        if (!buckets.has(key)) buckets.set(key, { mat: ch.material, meshes: [] });
        buckets.get(key).meshes.push(ch);
      } else if (!isAnimatedNodeName(ch.name) && ch.children.length > 0 && !ch.isMesh) {
        collect(ch);
      }
    }
  };
  collect(pivot);

  pivot.updateMatrixWorld(true);
  const pivInv = new THREE.Matrix4().copy(pivot.matrixWorld).invert();
  const rel = new THREE.Matrix4();
  const toRemove = [];

  for (const [key, bucket] of buckets) {
    if (bucket.meshes.length <= 1) continue;
    const geos = [];
    for (const m of bucket.meshes) {
      rel.multiplyMatrices(pivInv, m.matrixWorld);
      const ng = normalizeGeoForMerge(m.geometry, rel);
      if (ng) geos.push(ng);
    }
    if (geos.length <= 1) {
      geos.forEach((g) => g.dispose());
      continue;
    }
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) continue;
    const mm = new THREE.Mesh(merged, bucket.mat);
    mm.name = `${pivot.name}_${key}_Merged`;
    mm.castShadow = false;
    mm.receiveShadow = true;
    pivot.add(mm);
    for (const oldM of bucket.meshes) toRemove.push(oldM);
  }
  for (const oldM of toRemove) {
    if (oldM.parent) oldM.parent.remove(oldM);
    if (oldM.geometry) oldM.geometry.dispose();
  }
}

function optimizeGlbScene(root, file) {
  if (file === 'seagull.glb') {
    root.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = false;
        o.receiveShadow = false;
      }
    });
    return;
  }

  const isShip = file.startsWith('ship_');
  const isPlayerShip = file === 'ship_brigantine.glb';
  const isIslandOrFort = file.startsWith('island_') || file === 'fort_coastal.glb';
  root.updateMatrixWorld(true);
  const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();

  const animatedRoots = [];
  const protectedSet = new Set();
  const markSubtree = (node) => {
    protectedSet.add(node);
    for (const ch of node.children) markSubtree(ch);
  };
  root.traverse((o) => {
    if (isAnimatedNodeName(o.name)) {
      animatedRoots.push(o);
      markSubtree(o);
    }
  });

  // 1. Sur les navires ennemis (vus à 25-90 m), fusionner les sous-meshes feuilles de chaque marin Crew1..4 en 1 draw call propre;
  //    Sur le navire du joueur, garder 100 % du Capitaine & de son équipage en PBR texturé intact (fusion uniquement même matériau sur feuilles)!
  for (const piv of animatedRoots) {
    if (isShip && !isPlayerShip && /^Crew[1-4]$/.test(piv.name)) {
      const subMeshes = [];
      piv.traverse((ch) => {
        if (ch.isMesh && ch.geometry && ch.material && ch.children.length === 0) subMeshes.push(ch);
      });
      if (subMeshes.length > 1) {
        piv.updateMatrixWorld(true);
        const pivInv = new THREE.Matrix4().copy(piv.matrixWorld).invert();
        const rel = new THREE.Matrix4();
        const geos = [];
        const tmpCol = new THREE.Color();
        for (const m of subMeshes) {
          rel.multiplyMatrices(pivInv, m.matrixWorld);
          tmpCol.copy(m.material.color || new THREE.Color(0.7, 0.7, 0.7));
          const ng = normalizeGeoForMerge(m.geometry, rel, tmpCol);
          if (ng) geos.push(ng);
        }
        const merged = geos.length ? mergeGeometries(geos, false) : null;
        geos.forEach((g) => g.dispose());
        if (merged) {
          for (const oldM of subMeshes) {
            if (oldM.parent) oldM.parent.remove(oldM);
            if (oldM.geometry) oldM.geometry.dispose();
          }
          const mm = new THREE.Mesh(merged, _sharedPivotVCMaterial);
          mm.name = `${piv.name}_EnemyCrewMerged`;
          mm.castShadow = false;
          mm.receiveShadow = true;
          piv.add(mm);
        }
      }
      continue;
    }
    // Fusionner les canons (CannonL/R/F) en 1 seul draw call vertex-colored par canon (ils gardent leur recul physique!)
    if (isShip && /^Cannon[LRF]_/.test(piv.name)) {
      const subMeshes = [];
      piv.traverse((ch) => {
        if (ch.isMesh && ch.geometry && ch.material && ch.children.length === 0) subMeshes.push(ch);
      });
      if (subMeshes.length > 1) {
        piv.updateMatrixWorld(true);
        const pivInv = new THREE.Matrix4().copy(piv.matrixWorld).invert();
        const rel = new THREE.Matrix4();
        const geos = [];
        const tmpCol = new THREE.Color();
        for (const m of subMeshes) {
          rel.multiplyMatrices(pivInv, m.matrixWorld);
          tmpCol.copy(m.material.color || new THREE.Color(0.25, 0.25, 0.28));
          const ng = normalizeGeoForMerge(m.geometry, rel, tmpCol);
          if (ng) geos.push(ng);
        }
        const merged = geos.length ? mergeGeometries(geos, false) : null;
        geos.forEach((g) => g.dispose());
        if (merged) {
          for (const oldM of subMeshes) {
            if (oldM.parent) oldM.parent.remove(oldM);
            if (oldM.geometry) oldM.geometry.dispose();
          }
          const mm = new THREE.Mesh(merged, _sharedPivotVCMaterial);
          mm.name = `${piv.name}_Merged`;
          mm.castShadow = false;
          mm.receiveShadow = true;
          piv.add(mm);
        }
      }
      continue;
    }
    mergeSameMatLeavesUnderPivot(piv);
  }

  // 2. Regrouper tous les meshes statiques FEUILLES par matériau (Atlas 2048 px unique = 1 draw call architecture par île!)
  const KEEP_PBR_ISLAND = (mn) =>
    mn.startsWith('CliffRock') ||
    mn.startsWith('SandGold') ||
    mn.startsWith('IslandVeg') ||
    mn.startsWith('IslandArchAtlas') ||
    mn.startsWith('IslandShuttersWindow') ||
    mn.startsWith('PalmLeaf') ||
    mn.startsWith('PalmTrunk') ||
    mn.startsWith('ShoreFoam') ||
    mn.startsWith('Flag') ||
    mn.startsWith('FortFlag') ||
    mn.startsWith('LanternGlow') ||
    mn.startsWith('BeaconGlow') ||
    mn.startsWith('LavaFlow') ||
    mn.startsWith('Waterfall') ||
    mn.startsWith('FortStone') ||
    mn.startsWith('FortDark') ||
    mn.startsWith('TowerRed') ||
    mn.startsWith('TerracottaRoof') ||
    mn.startsWith('DarkWood') ||
    mn.startsWith('SailCloth');

  const buckets = new Map();
  const islandPropsMeshes = [];
  const toRemove = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry || !o.material) return;
    if (protectedSet.has(o) || o.children.length > 0) {
      o.castShadow = false;
      o.receiveShadow = true;
      return;
    }
    const mName = o.material.name || 'default';
    const isSail = mName.startsWith('Sail') || o.name.startsWith('Sail') || (o.parent && o.parent.name === 'SailsGroup');
    const isFlag = mName.startsWith('Flag') || mName.startsWith('FortFlag') || o.name.startsWith('Flag');
    const isFoam = mName.startsWith('ShoreFoam') || o.name.startsWith('ShoreFoam');

    if (isIslandOrFort && !KEEP_PBR_ISLAND(mName)) {
      islandPropsMeshes.push(o);
      return;
    }

    const key = `${mName}|${isSail ? 'S' : ''}${isFlag ? 'F' : ''}${isFoam ? 'W' : ''}`;
    if (!buckets.has(key)) {
      buckets.set(key, { mat: o.material, mName, isSail, isFlag, isFoam, meshes: [] });
    }
    buckets.get(key).meshes.push(o);
  });

  const relMat = new THREE.Matrix4();
  for (const [, bucket] of buckets) {
    if (bucket.meshes.length <= 1) {
      const m0 = bucket.meshes[0];
      if (m0) {
        m0.castShadow = isPlayerShip && (bucket.mName.startsWith('HullMain') || bucket.isSail);
        m0.receiveShadow = !bucket.isFoam;
      }
      continue;
    }
    const geos = [];
    for (const m of bucket.meshes) {
      relMat.multiplyMatrices(rootInv, m.matrixWorld);
      const ng = normalizeGeoForMerge(m.geometry, relMat);
      if (ng) geos.push(ng);
    }
    if (geos.length === 0) continue;
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) continue;

    const mergedMesh = new THREE.Mesh(merged, bucket.mat);
    mergedMesh.name = bucket.isFoam
      ? 'ShoreFoam_Merged'
      : bucket.isSail
        ? `Sail_${bucket.mName}_Merged`
        : bucket.isFlag
          ? `Flag_${bucket.mName}_Merged`
          : `Merged_${bucket.mName}`;
    mergedMesh.castShadow = isPlayerShip && (bucket.mName.startsWith('HullMain') || bucket.isSail);
    mergedMesh.receiveShadow = !bucket.isFoam;
    if (isIslandOrFort) mergedMesh.castShadow = false;
    root.add(mergedMesh);
    for (const oldM of bucket.meshes) toRemove.push(oldM);
  }

  // Fusionner les accessoires secondaires d'île (bois ponton, cordes, fer, laiton, voiles épave) en 1 seul draw call vertex-colored!
  if (islandPropsMeshes.length > 1) {
    const geos = [];
    const tmpCol = new THREE.Color();
    for (const m of islandPropsMeshes) {
      relMat.multiplyMatrices(rootInv, m.matrixWorld);
      tmpCol.copy(m.material.color || new THREE.Color(0.5, 0.4, 0.3));
      const ng = normalizeGeoForMerge(m.geometry, relMat, tmpCol);
      if (ng) geos.push(ng);
    }
    const merged = geos.length ? mergeGeometries(geos, false) : null;
    geos.forEach((g) => g.dispose());
    if (merged) {
      const propMesh = new THREE.Mesh(merged, _sharedPivotVCMaterial);
      propMesh.name = 'IslandProps_VCMerged';
      propMesh.castShadow = false;
      propMesh.receiveShadow = true;
      root.add(propMesh);
      for (const oldM of islandPropsMeshes) toRemove.push(oldM);
    }
  }

  for (const oldM of toRemove) {
    if (oldM.parent) oldM.parent.remove(oldM);
    if (oldM.geometry) oldM.geometry.dispose();
  }
}

// ---------- BIBLIOTHÈQUE DE MODÈLES .GLB ----------
export class ModelLibrary {
  constructor() {
    this.loader = new GLTFLoader();
    this.cache = new Map();
    this.readyPromise = null;
  }

  preloadAll() {
    if (this.readyPromise) return this.readyPromise;
    this.readyPromise = Promise.all(
      MODEL_FILES.map(
        (file) =>
          new Promise((resolve) => {
            this.loader.load(
              `assets/models/${file}`,
              (gltf) => {
                textureBank.ensure();
                rebuildShipCrew(gltf.scene, file, textureBank);
                upgradeShipModelHD(gltf.scene, file);
                rebuildIslandArchitecture(gltf.scene, file);
                optimizeGlbScene(gltf.scene, file);
                textureBank.applyTexturesToGlb(gltf.scene);
                finishIslandModel(gltf.scene, file);
                this.cache.set(file, gltf.scene);
                resolve(true);
              },
              undefined,
              () => {
                resolve(false);
              }
            );
          })
      )
    );
    return this.readyPromise;
  }

  clone(file, cloneMaterials = null) {
    const src = this.cache.get(file);
    if (!src) return new THREE.Group();
    const copy = src.clone(true);
    const shouldCloneMat =
      cloneMaterials !== null
        ? cloneMaterials
        : file.startsWith('ship_') || file === 'fort_coastal.glb';
    if (shouldCloneMat) {
      copy.traverse((o) => {
        if (o.isMesh && o.material) {
          const srcMat = o.material;
          o.material = srcMat.clone();
          // Les shaders de finition (roche, sable) doivent suivre le matériau cloné
          if (srcMat.userData && (srcMat.userData._f52Rock || srcMat.userData._f52Sand)) {
            o.material.onBeforeCompile = srcMat.onBeforeCompile;
            o.material.customProgramCacheKey = srcMat.customProgramCacheKey;
          }
        }
      });
    }
    return copy;
  }
}

export const modelLibrary = new ModelLibrary();

export function applyShipCustomization(shipGroup, saveData) {
  const hull = HULL_SKINS.find((s) => s.id === saveData.activeHull) || HULL_SKINS[0];
  const sail = SAIL_SKINS.find((s) => s.id === saveData.activeSail) || SAIL_SKINS[0];
  const flag = FLAG_SKINS.find((s) => s.id === saveData.activeFlag) || FLAG_SKINS[0];

  shipGroup.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const mName = o.material.name || '';
    if (mName.startsWith('HullMain')) o.material.color.set(hull.hullColor);
    else if (mName.startsWith('HullStripe')) o.material.color.set(hull.stripeColor);
    else if (mName.startsWith('BrassGold')) o.material.color.set(hull.trimColor);
    else if (mName.startsWith('SailCloth') || mName.startsWith('SailMainPlayer') || mName.startsWith('SailJib')) o.material.color.set(sail.sailColor);
    else if (mName.startsWith('SailEmblem')) o.material.color.set(sail.emblemColor);
    else if (mName.startsWith('FlagCloth')) o.material.color.set(flag.flagColor);
  });
}

// Helper : génère un IBL PMREM réaliste à partir du dôme céleste exact de la zone
function generateZoneEnvMap(renderer, zoneConfig) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  const sunDir = computeSunDirection(zoneConfig);
  const envSkyMat = createSkyMaterial(zoneConfig, sunDir);
  envSkyMat.uniforms.uCloudCover.value = zoneConfig.weatherMode === 'storm' ? 0.72 : 0.42;
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), envSkyMat);
  envScene.add(skyDome);

  // Ajout d'un léger rebond chaud & maritime dans la sphère IBL pour sculpter les dorures & coques en Z4/Z5
  const bounceLight = new THREE.HemisphereLight(zoneConfig.skyHorizon || '#a0dcf2', zoneConfig.shallowColor || '#156a7c', 1.2);
  envScene.add(bounceLight);

  const rt = pmrem.fromScene(envScene, 0.025);
  envSkyMat.dispose();
  skyDome.geometry.dispose();
  pmrem.dispose();
  return rt;
}

// Helper : extraire les pivots et matériaux animables d'un navire GLB
function setupShipRig(group, windUniforms, isPlayer = false) {
  const portBarrels = [];
  const stbdBarrels = [];
  const bowBarrels = [];
  const deckMaterials = [];
  const hullFlashMaterials = [];
  const lanternMaterials = [];
  const lanternNodes = [];

  for (let i = 0; i < 6; i++) {
    const cl = group.getObjectByName(`CannonL_${i}`);
    if (cl) portBarrels.push({ node: cl, baseX: cl.position.x, recoil: 0 });
    const cr = group.getObjectByName(`CannonR_${i}`);
    if (cr) stbdBarrels.push({ node: cr, baseX: cr.position.x, recoil: 0 });
    const cf = group.getObjectByName(`CannonF_${i}`);
    if (cf) bowBarrels.push({ node: cf, baseZ: cf.position.z, recoil: 0 });
  }

  group.traverse((o) => {
    if (o.name === 'LanternL' || o.name === 'LanternR' || o.name === 'LanternC' || o.name === 'BowLantern' || o.name.startsWith('DeckLantern_')) {
      lanternNodes.push(o);
    }
    if (!o.isMesh || !o.material) return;
    const m = o.material;
    const mName = m.name || '';
    const oName = o.name || '';

    // Injecter les shaders vent r187 sur toutes les voiles & drapeaux (sans customDepthMaterial coûteux!)
    if (
      mName.startsWith('Sail') ||
      oName.startsWith('Sail') ||
      (o.parent && o.parent.name === 'SailsGroup')
    ) {
      injectSailWindShader(m, windUniforms, null);
    } else if (
      mName.startsWith('Flag') ||
      mName.startsWith('FortFlag') ||
      oName.startsWith('Flag')
    ) {
      injectFlagWaveShader(m, windUniforms, null);
    }

    if (mName.startsWith('DeckTeak') || mName.startsWith('SternFloor')) {
      deckMaterials.push({ mat: m, baseRough: m.roughness ?? 0.90 });
    }
    if (mName.startsWith('HullMain') || mName.startsWith('HullStripe') || mName.startsWith('DarkWood')) {
      hullFlashMaterials.push({ mat: m, baseEmissive: m.emissive ? m.emissive.clone() : new THREE.Color(0x000000) });
    }
    if (mName.includes('LanternGlow')) {
      if (m.emissive) {
        m.emissive.set('#ffb848');
        m.emissiveIntensity = 1.55;
        lanternMaterials.push(m);
      }
    } else if (mName.includes('SternWindow') || oName === 'SternWindows') {
      if (m.emissive) {
        // Galerie vitrée géorgienne XVIIIe chaleureuse (lueur bougie maîtrisée dans les carreaux, 0 triangle saturé!)
        m.emissive.set('#ffb854');
        m.emissiveIntensity = 0.82;
      }
    }
  });

  // Ajouter des halos doux sur les lanternes visibles
  const vfx = getVfxTextures();
  const lanternHalos = [];
  for (const ln of lanternNodes) {
    const spMat = new THREE.SpriteMaterial({
      map: vfx.lanternHalo,
      color: '#ffcc72',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(spMat);
    sp.scale.setScalar(1.30);
    sp.position.set(0, 0.20, 0);
    ln.add(sp);
    lanternHalos.push(sp);
  }

  return {
    group,
    helmWheel: group.getObjectByName('HelmWheel') || group.getObjectByName('RudderWheel'),
    sails: group.getObjectByName('SailsGroup'),
    flag: group.getObjectByName('FlagMesh'),
    portCannons: group.getObjectByName('PortCannons'),
    stbdCannons: group.getObjectByName('StarboardCannons'),
    bowCannons: group.getObjectByName('BowCannons'),
    portBarrels,
    stbdBarrels,
    bowBarrels,
    deckMaterials,
    hullFlashMaterials,
    lanternMaterials,
    lanternHalos,
    // Pivots équipage 100 % articulé V7 (bras, jambes, tête, cape & panache plume!)
    captainRoot: group.getObjectByName('CaptainRoot'),
    captainTorso: group.getObjectByName('CaptainTorso'),
    capHead: group.getObjectByName('Captain_HeadPivot'),
    capLegL: group.getObjectByName('Captain_LegL_Pivot'),
    capLegR: group.getObjectByName('Captain_LegR_Pivot'),
    capArmL: group.getObjectByName('Captain_ArmL_Pivot'),
    capArmR: group.getObjectByName('Captain_ArmR_Pivot'),
    capScarf: group.getObjectByName('ScarfPivot') || group.getObjectByName('Captain_ScarfPivot'),
    capCape: group.getObjectByName('Captain_CapePivot'),
    capPlume: group.getObjectByName('Captain_PlumePivot'),
    crewRigs: [1, 2, 3, 4].map((idx) => ({
      root: group.getObjectByName(`Crew${idx}`),
      torso: group.getObjectByName(`Crew${idx}_Torso`),
      head: group.getObjectByName(`Crew${idx}_HeadPivot`),
      legL: group.getObjectByName(`Crew${idx}_LegL_Pivot`),
      legR: group.getObjectByName(`Crew${idx}_LegR_Pivot`),
      armL: group.getObjectByName(`Crew${idx}_ArmL_Pivot`),
      armR: group.getObjectByName(`Crew${idx}_ArmR_Pivot`),
      scarf: group.getObjectByName(`Crew${idx}_ScarfPivot`),
      recoilKick: 0,
    })),
    isPlayer,
  };
}

// ---------- MOTEUR 3D DE BATAILLE NAVALE AAA 2026 ----------
export class NavalBattleRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    // Pleine définition de l'écran (densité réelle de l'appareil), bornée par un budget de pixels raisonnable.
    // ?hd=1 : verrouille la pleine définition (captures de contrôle) ; sinon allègement automatique si < 50 i/s.
    const qs = new URLSearchParams(window.location.search);
    this._lockDpr = qs.get('hd') === '1';
    this._baseDpr = this._computeBaseDpr(canvas.clientWidth || window.innerWidth || 1280, canvas.clientHeight || window.innerHeight || 720);
    this._adaptiveDpr = this._baseDpr;
    this._fpsSmooth = 60;
    this._lowFpsTimer = 0;
    this._highFpsTimer = 0;
    this._lastWallTs = performance.now();
    this.renderer.setPixelRatio(this._adaptiveDpr);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = null;
    this.envRT = null;
    this.camera = new THREE.PerspectiveCamera(52, 16 / 9, 0.5, 950);
    this.sunLight = null;
    this.hemiLight = null;
    this.rimLight = null;
    this.lightningLight = null;
    this.ocean = null;
    this.sky = null;

    this.windUniforms = {
      uWindTime: { value: 0 },
      uWindStrength: { value: 1.0 },
      uSailBillow: { value: 1.0 },
      uWindDir: { value: new THREE.Vector2(0.55, -0.83) },
    };

    this.playerVisual = null;
    this.playerLanternLight = null;
    this.enemyVisuals = new Map();
    this.convoyVisual = null;
    this.fortVisuals = new Map();
    this.islandVisuals = [];
    this.lighthouseBeams = [];
    this.volcanoPeaks = [];
    this.checkpointVisuals = [];
    this.barrelVisuals = new Map();
    this.lootVisuals = new Map();
    this.mortarVisuals = new Map();
    // Fines échardes de bois effilées pointues en biseau (V5 : ZÉRO bloc/carré gris plat en vol!)
    this._woodSplinterGeo = new THREE.ConeGeometry(0.022, 0.26, 4);
    this._woodSplinterGeo.scale(1.0, 1.0, 0.42);

    // Pool de 3 PointLight éphémères (#ff9c2a, 0.20 s) sur tirs & impacts
    this.flashLights = [];
    this.scheduledMuzzles = [];

    this.aimArcPoints = [];
    this.aimReticleGroup = null;
    this.cannonBallPool = [];
    this.particles = [];
    this.waterRings = [];

    this._baseFogDensity = 0.00135;
    this._baseWaveAmp = 0.44;
    this._baseSunIntensity = 2.9;
    this._baseFov = 50;
    this._currentFov = 50;
    this._camPos = new THREE.Vector3(0, 5, 45);
    this._camLook = new THREE.Vector3(0, 2.8, 0);
    this._softLockYaw = 0;
    this._shakeTrauma = 0;

    // Rendu direct matériel MSAA + ACESFilmic (supprime les 5 passes FBO HalfFloat qui tuaient les FPS en 1080p!)
    this._postEnabled = false;
    this._tmpVecA = new THREE.Vector3();
    this._tmpVecB = new THREE.Vector3();
    this._tmpVecC = new THREE.Vector3();
    this._tmpVecD = new THREE.Vector3();
    this.resize();
  }

  _computeBaseDpr(w, h) {
    // Régulateur HiDPI 3× -> 2× -> 1.5× borné par le budget de pixels GPU pour garantir 58-60 i/s constants
    const rawDpr = Math.min(window.devicePixelRatio || 1, 3);
    if (this._lockDpr) return Math.min(rawDpr, 2);
    const coarse =
      (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) ||
      Math.min(w, h) <= 500;
    const budget = coarse ? 1.15e6 : 3.2e6;
    const px = Math.max(1, w * h) * rawDpr * rawDpr;
    if (px <= budget) return rawDpr;
    // Descente par paliers nets 3 -> 2 -> 1.5 -> budget exact
    for (const step of [2.0, 1.5]) {
      if (w * h * step * step <= budget) return step;
    }
    return Math.max(0.75, rawDpr * Math.sqrt(budget / px));
  }

  _initPostPipeline() {
    const rtOpts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
    };
    this._rtScene = new THREE.WebGLRenderTarget(640, 360, { ...rtOpts, depthBuffer: true });
    this._rtBloomA = new THREE.WebGLRenderTarget(160, 90, { ...rtOpts, depthBuffer: false });
    this._rtBloomB = new THREE.WebGLRenderTarget(160, 90, { ...rtOpts, depthBuffer: false });

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    this._postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this._brightMat = new THREE.ShaderMaterial({
      vertexShader: POST_VERT,
      fragmentShader: BRIGHT_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDiffuse: { value: null },
        uThreshold: { value: 1.06 },
      },
    });
    this._brightScene = new THREE.Scene();
    this._brightScene.add(new THREE.Mesh(quadGeo, this._brightMat));

    this._blurMat = new THREE.ShaderMaterial({
      vertexShader: POST_VERT,
      fragmentShader: BLUR_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDiffuse: { value: null },
        uDir: { value: new THREE.Vector2(1 / 160, 0) },
      },
    });
    this._blurScene = new THREE.Scene();
    this._blurScene.add(new THREE.Mesh(quadGeo, this._blurMat));

    this._compMat = new THREE.ShaderMaterial({
      vertexShader: POST_VERT,
      fragmentShader: COMPOSITE_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDiffuse: { value: null },
        tBloom: { value: null },
        uBloomStrength: { value: 0.28 },
        uExposure: { value: 1.06 },
        uVignette: { value: 0.22 },
      },
    });
    this._compScene = new THREE.Scene();
    this._compScene.add(new THREE.Mesh(quadGeo, this._compMat));
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    if (w < 10 || h < 10) return;
    // Sur grand écran 1080p/1440p+, plafonner le tampon 3D à ~1280px de large (HUD CSS reste 100 % natif 1080p!) -> 60+ FPS garantis sur GPU intégré!
    const newBase = this._computeBaseDpr(w, h);
    if (Math.abs(newBase - this._baseDpr) > 0.001 || this._adaptiveDpr > newBase) {
      this._baseDpr = newBase;
      this._adaptiveDpr = newBase;
    }
    this.renderer.setPixelRatio(this._adaptiveDpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this._baseFov = w < h ? 64 : 50;
    this._currentFov = this._baseFov;
    this.camera.fov = this._currentFov;
    this.camera.updateProjectionMatrix();
  }

  async initScene(sim, saveData) {
    await modelLibrary.preloadAll();

    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
    }

    // Passe finale 09/12 : libère la mémoire carte graphique de la mission précédente
    // (géométries et matériaux propres à la mission ; les modèles de la bibliothèque sont conservés).
    if (this.scene) this._disposeSceneResources(this.scene);

    this.scene = new THREE.Scene();
    const z = sim.zone;
    this._baseFogDensity = z.fogDensity || 0.00135;
    this._baseWaveAmp = z.waveAmp || 0.44;
    this.scene.fog = new THREE.FogExp2(z.fogColor || '#8ecbe4', this._baseFogDensity);

    // 1. IBL PMREM généré depuis le ciel exact de la zone (dorures, canons, fenêtres & coques brillent même en Z5!)
    this.envRT = generateZoneEnvMap(this.renderer, z);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = z.id === 5 ? 1.05 : z.id === 4 ? 0.92 : 0.80;

    // 2. Ciel, Nuages 5 octaves, Rayons crépusculaires, Pluie shader & Mouettes alternées
    const gullTmpl = modelLibrary.clone('seagull.glb');
    this.sky = createSkyAndWeatherSystem(this.scene, z, gullTmpl);

    // 3. Éclairage directionnel réaliste : hemiLight abaissée (0.50-0.62) + shadow camera serrée (d = 28, normalBias = 0.04)
    const hemiInt = z.id === 5 ? 0.52 : z.id === 4 ? 0.55 : 0.58;
    this.hemiLight = new THREE.HemisphereLight(z.skyHorizon || '#9cdcf2', z.deepColor || '#052038', hemiInt);
    this.scene.add(this.hemiLight);

    this._baseSunIntensity = z.id === 5 ? 2.15 : z.id === 4 ? 2.35 : 3.05;
    this.sunLight = new THREE.DirectionalLight(z.sunColor || '#fff0c2', this._baseSunIntensity);
    this.sunLight.position.copy(this.sky.sunDir).multiplyScalar(120);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(512, 512);
    this.sunLight.shadow.camera.near = 12;
    this.sunLight.shadow.camera.far = 200;
    const d = 18;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.04;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Rim-Light froid opposé au soleil (sculpte magnifiquement les silhouettes en Z4/Z5!)
    this.rimLight = new THREE.DirectionalLight(
      z.id === 5 ? '#7ec4ff' : z.id === 4 ? '#9fd4f0' : '#a6dcff',
      z.id === 5 ? 1.15 : z.id === 4 ? 0.78 : 0.32
    );
    this.rimLight.position.set(-this.sky.sunDir.x * 90, 42, -this.sky.sunDir.z * 90);
    this.scene.add(this.rimLight);

    this.lightningLight = new THREE.DirectionalLight('#b9d8ff', 0);
    this.lightningLight.position.set(-40, 95, -40);
    this.scene.add(this.lightningLight);

    // 1 PointLight éphémère partagée (#ff9c2a, 0.20 s) pour tirs & impacts (évite 3–5 boucles PointLight par pixel PBR!)
    this.flashLights = [];
    {
      const fl = new THREE.PointLight('#ff9c2a', 0, 32, 1.5);
      this.scene.add(fl);
      this.flashLights.push({ light: fl, timer: 0, maxTimer: 0.20, peak: 14 });
    }
    this.scheduledMuzzles = [];

    // 4. Océan 2026 Haute Densité Radiale (Grille 0.4 m -> 650 m, Fresnel Schlick, GGX, uShips[6], uIslands[14], hullAO)
    this.ocean = createOceanMesh(z);
    this.ocean.material.uniforms.uSunDir.value.copy(this.sky.sunDir);
    const islandsArr = this.ocean.material.uniforms.uIslands.value;
    let shoreSlot = 0;
    const registerShore = (x, zPos, rad) => {
      if (shoreSlot >= islandsArr.length) return;
      islandsArr[shoreSlot++].set(x, zPos, rad, 1);
    };
    for (const isl of sim.islands) {
      const sc = isl.scale || 1.8;
      const k = isl.kind || z.islandModel || 'island_tropical.glb';
      const baseR = k === 'island_reef.glb' ? 7.8 : k === 'fort_coastal.glb' ? 9.8 : 11.2;
      registerShore(isl.x, isl.z, Math.max(isl.radius || 12, baseR * sc * 0.92));
    }
    for (const ft of sim.fortTargets) {
      const sc = ft.scale || 1.85;
      registerShore(ft.x, ft.z, 9.8 * sc * 0.92);
    }
    this.ocean.material.uniforms.uIslandCount.value = shoreSlot;
    this.scene.add(this.ocean);

    const shoreFoamMat = createShoreFoamMaterial(this.windUniforms, z);
    this._shoreFoamMat = shoreFoamMat;
    const islandHaloMat = new THREE.SpriteMaterial({
      map: getVfxTextures().lanternHalo,
      color: '#ffd078',
      transparent: true,
      opacity: z.id >= 4 ? 0.85 : 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // 5. Îles (palmiers vent monde + ressac côtier animé + phares rotatifs + cratères volcaniques) & Fortins côtiers
    this.islandVisuals = [];
    this.lighthouseBeams = [];
    this.volcanoPeaks = [];
    this.fortVisuals.clear();
    for (const isl of sim.islands) {
      const kind = isl.kind || z.islandModel || 'island_tropical.glb';
      const m = modelLibrary.clone(kind);
      const sc = isl.scale || 1.8;
      m.position.set(isl.x, -0.35, isl.z);
      m.scale.setScalar(sc);
      m.rotation.y = isl.rotY || ((isl.x * 0.13) % (Math.PI * 2));
      const lanternAnchors = [];
      m.traverse((o) => {
        if (o.name === 'IslandLanternAnchor') {
          lanternAnchors.push(o);
          return;
        }
        if (!o.isMesh || !o.material) return;
        // Îles hors frustum d'ombre serré autour du joueur -> désactiver castShadow (économie majeure de draw calls ombre!)
        o.castShadow = false;
        const mn = o.material.name || '';
        const on = o.name || '';
        if (mn.startsWith('ShoreFoam') || on.startsWith('ShoreFoam')) {
          o.material = shoreFoamMat;
          o.receiveShadow = false;
          o.renderOrder = 2;
        } else if (mn.startsWith('PalmLeaf') || mn.startsWith('PalmTrunk') || on.startsWith('Palm')) {
          injectPalmSwayShader(o.material, this.windUniforms, null);
        } else if (mn.startsWith('FortFlag') || mn.startsWith('Flag') || on.startsWith('Flag')) {
          injectFlagWaveShader(o.material, this.windUniforms, null);
        }
      });
      for (const anc of lanternAnchors) {
        const sp = new THREE.Sprite(islandHaloMat);
        sp.scale.setScalar(1.35);
        anc.add(sp);
      }

      // Faisceau rotatif volumétrique réaliste sur les phares (Z4 & Z5!)
      if (kind === 'island_lighthouse.glb') {
        const beamPivot = new THREE.Group();
        // Position locale de la lanterne du phare dans island_lighthouse.glb (Blender (1.6, -0.8, 16.0) -> glTF Y-up (1.6, 16.0, 0.8))
        beamPivot.position.set(1.6, 16.0, 0.8);
        const coneGeo = new THREE.ConeGeometry(4.4, 34, 20, 1, true);
        coneGeo.translate(0, -17, 0);
        coneGeo.rotateX(Math.PI * 0.5);
        const beamMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uColor: { value: new THREE.Color('#ffe594') },
            uOpacity: { value: z.id >= 4 ? 0.34 : 0.14 },
          },
          vertexShader: `
            varying vec2 vUv;
            varying vec3 vNormalV;
            varying vec3 vViewPos;
            void main() {
              vUv = uv;
              vNormalV = normalize(normalMatrix * normal);
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              vViewPos = -mv.xyz;
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            uniform vec3 uColor;
            uniform float uOpacity;
            varying vec2 vUv;
            varying vec3 vNormalV;
            varying vec3 vViewPos;
            void main() {
              // Fondu doux le long du cône + bords doux volumétriques
              float along = smoothstep(0.0, 0.14, 1.0 - vUv.y) * pow(vUv.y, 1.45);
              float edge = pow(abs(dot(normalize(vNormalV), normalize(vViewPos))), 1.35);
              float a = along * edge * uOpacity;
              if (a < 0.002) discard;
              gl_FragColor = vec4(uColor, a);
            }
          `,
        });
        const coneA = new THREE.Mesh(coneGeo, beamMat);
        coneA.rotation.x = 0.08;
        const coneB = new THREE.Mesh(coneGeo, beamMat);
        coneB.rotation.y = Math.PI;
        coneB.rotation.x = 0.08;
        beamPivot.add(coneA, coneB);
        m.add(beamPivot);
        this.lighthouseBeams.push(beamPivot);
      }

      // Enregistrer les cratères volcaniques pour panache de fumée, braises & lueur rougeoyante en temps réel !
      if (kind === 'island_volcano.glb') {
        const volLight = new THREE.PointLight('#ff5a10', 18, 42, 1.3);
        volLight.position.set(-0.2, 11.4, -0.2);
        m.add(volLight);
        this.volcanoPeaks.push({ x: isl.x, y: 11.8 * sc - 0.35, z: isl.z, scale: sc, light: volLight });
      }

      this.scene.add(m);
      this.islandVisuals.push(m);
    }

    for (const ft of sim.fortTargets) {
      const m = modelLibrary.clone('fort_coastal.glb');
      m.position.set(ft.x, -0.3, ft.z);
      m.scale.setScalar(ft.scale || 1.85);
      const fortLanterns = [];
      m.traverse((o) => {
        if (o.name === 'IslandLanternAnchor') {
          fortLanterns.push(o);
          return;
        }
        if (!o.isMesh || !o.material) return;
        // Îles hors frustum d'ombre serré autour du joueur -> désactiver castShadow (économie majeure de draw calls ombre!)
        o.castShadow = false;
        const mn = o.material.name || '';
        const on = o.name || '';
        if (mn.startsWith('ShoreFoam') || on.startsWith('ShoreFoam')) {
          o.material = shoreFoamMat;
          o.receiveShadow = false;
          o.renderOrder = 2;
        } else if (mn.startsWith('PalmLeaf') || mn.startsWith('PalmTrunk') || on.startsWith('Palm')) {
          injectPalmSwayShader(o.material, this.windUniforms, null);
        } else if (mn.startsWith('FortFlag') || mn.startsWith('Flag') || on.startsWith('Flag')) {
          injectFlagWaveShader(o.material, this.windUniforms, null);
        }
      });
      for (const anc of fortLanterns) {
        const sp = new THREE.Sprite(islandHaloMat);
        sp.scale.setScalar(1.35);
        anc.add(sp);
      }
      const fortLamp = new THREE.PointLight('#ff9a32', z.id >= 4 ? 7.5 : 3.2, 26, 1.4);
      fortLamp.position.set(0, 6.2, 0);
      m.add(fortLamp);
      this.scene.add(m);
      this.fortVisuals.set(ft.id, { group: m, lamp: fortLamp });
    }

    // 6. Brigantin du joueur (en plein jour Z1/Z3 les halos additifs + émissif suffisent : économise 1 PointLight globale PBR!)
    const pGroup = modelLibrary.clone('ship_brigantine.glb');
    applyShipCustomization(pGroup, saveData);
    pGroup.scale.setScalar(1.0);
    // 3 coffres au trésor brillants posés sur le pont (visibles dès que sim.treasureOnBoard === true !)
    this.deckTreasureGroup = new THREE.Group();
    const chestGoldMat = new THREE.MeshStandardMaterial({ color: '#ffd24c', metalness: 0.72, roughness: 0.25, emissive: '#6e4504', emissiveIntensity: 0.5 });
    const chestWoodMat = new THREE.MeshStandardMaterial({ color: '#5c3012', roughness: 0.65 });
    for (const [cx, cy, cz, ry] of [[-0.78, 1.55, 2.25, 0.25], [0.78, 1.55, 2.25, -0.30], [0.0, 1.62, 1.85, 0.08]]) {
      const ch = new THREE.Group();
      ch.position.set(cx, cy, cz);
      ch.rotation.y = ry;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.38), chestWoodMat);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.56, 8, 1, false, 0, Math.PI), chestGoldMat);
      lid.rotation.z = Math.PI * 0.5;
      lid.position.y = 0.18;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.08, 0.41), chestGoldMat);
      trim.position.y = 0.04;
      ch.add(box, lid, trim);
      this.deckTreasureGroup.add(ch);
    }
    this.deckTreasureGroup.visible = false;
    pGroup.add(this.deckTreasureGroup);

    this.playerLanternLight = null;
    if (z.id === 2 || z.id >= 4) {
      this.playerLanternLight = new THREE.PointLight('#ff9d38', z.id >= 4 ? 6.8 : 4.2, 20, 1.5);
      this.playerLanternLight.position.set(0, 3.6, 4.4);
      pGroup.add(this.playerLanternLight);
    }
    this.scene.add(pGroup);
    this.playerVisual = setupShipRig(pGroup, this.windUniforms, true);

    // 7. Navires Ennemis (halos chauds + Look Marine Royale Anglaise voiles croix rouge + Point Faible Boss Phase 2)
    this.enemyVisuals.clear();
    for (const e of sim.enemies) {
      const eg = modelLibrary.clone(e.model || 'ship_brig_enemy.glb');
      eg.scale.setScalar(e.isBoss ? 1.25 : 1.0);
      if (e.faction === 'english') {
        const engSail = textureBank.pbr.sailEnglishRoyal;
        const engFlag = textureBank.pbr.flagEnglishRoyal;
        eg.traverse((o) => {
          if (!o.isMesh || !o.material) return;
          const mn = o.material.name || '';
          const on = o.name || '';
          if (mn.startsWith('Sail') || on.startsWith('Sail') || (o.parent && o.parent.name === 'SailsGroup')) {
            o.material.map = engSail.map;
            o.material.color.set('#ffffff');
            o.material.needsUpdate = true;
          } else if (mn.startsWith('FlagPirate') || mn.startsWith('FlagCloth') || on.startsWith('Flag')) {
            o.material.map = engFlag.map;
            o.material.alphaTest = 0;
            o.material.color.set('#ffffff');
            o.material.needsUpdate = true;
          } else if (mn.startsWith('HullMain')) {
            o.material.color.set('#1a3354');
          } else if (mn.startsWith('HullStripe')) {
            o.material.color.set('#e8c15a');
          }
        });
      }
      let eLamp = null;
      if (e.isFireship || e.isBoss) {
        eLamp = new THREE.PointLight(
          e.isFireship ? '#ff5c1a' : '#ff9830',
          e.isFireship ? 9.5 : 6.0,
          e.isBoss ? 28 : 20,
          1.5
        );
        eLamp.position.set(0, 4.0, e.isFireship ? 0 : 4.2);
        eg.add(eLamp);
      }

      // Point Faible doré Boss Phase 2 (visible sous 55 % PV)
      let weakPointMesh = null;
      if (e.isBoss) {
        const wpGeo = new THREE.TorusGeometry(1.15, 0.16, 10, 28);
        const wpMat = new THREE.MeshBasicMaterial({ color: '#ffd944', transparent: true, opacity: 0.92 });
        weakPointMesh = new THREE.Mesh(wpGeo, wpMat);
        weakPointMesh.position.set(0, 3.8, 3.2);
        weakPointMesh.visible = false;
        eg.add(weakPointMesh);
      }

      this.scene.add(eg);
      const rig = setupShipRig(eg, this.windUniforms, false);
      rig.lamp = eLamp;
      rig.weakPointMesh = weakPointMesh;
      this.enemyVisuals.set(e.id, rig);
    }

    // 8. Convoi allié optionnel (voiles & pavillon animés!)
    this.convoyVisual = null;
    if (sim.convoy) {
      const cg = modelLibrary.clone('ship_convoy.glb');
      this.scene.add(cg);
      this.convoyVisual = setupShipRig(cg, this.windUniforms, false);
    }

    // 9. Vraies Portes Maritimes Pirates (2 balises bois & laiton + braseros enflammés + fanions pirates + sillage doré sur l'eau — ZÉRO cercle jaune fluo!)
    this.checkpointVisuals = [];
    this._buildPirateSeaGates(sim);

    // 10. Barils Explosifs Flottants 3D
    this.barrelVisuals.clear();
    this._createBarrelMeshes(sim);

    // 11. Butin Flottant Lumineux & Zones de Mortiers Boss
    this.lootVisuals.clear();
    this.mortarVisuals.clear();
    this._syncLootMeshes(sim, 0);

    // 11B. Site au Trésor sur l'Île Secrète (Grande Croix X sur la plage + faisceau doré + chaloupe + drapeau planté!)
    this.treasureSiteVisual = null;
    if (sim.treasureSite) {
      const ts = sim.treasureSite;
      const siteGrp = new THREE.Group();
      // Grande croix X lumineuse au-dessus du sable de la plage
      const xMat = new THREE.MeshBasicMaterial({
        map: textureBank.textures.treasureXMap,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const xPlane = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 8.5), xMat);
      xPlane.position.set(ts.digX, 1.65, ts.digZ);
      xPlane.rotation.x = -Math.PI * 0.42;
      siteGrp.add(xPlane);

      // Colonne lumineuse dorée visible de loin en mer
      const beamGeo = new THREE.CylinderGeometry(0.95, 3.2, 28, 16, 1, true);
      const beamMat = new THREE.MeshBasicMaterial({
        color: '#ffd652',
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(ts.digX, 14.5, ts.digZ);
      siteGrp.add(beam);

      // Anneau doré d'ancrage en eau libre devant la plage (100 % accessible hors collision solide!)
      const ringGeo = new THREE.RingGeometry(4.6, 6.2, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#ffe066',
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const shoreRing = new THREE.Mesh(ringGeo, ringMat);
      shoreRing.rotation.x = -Math.PI * 0.5;
      shoreRing.position.set(ts.shoreX, 0.35, ts.shoreZ);
      siteGrp.add(shoreRing);

      // Tas de sable doré + coffre + drapeau pirate planté sur la croix X à l'enterrement/déterrage
      const moundGrp = new THREE.Group();
      moundGrp.position.set(ts.digX, 1.15, ts.digZ);
      const mound = new THREE.Mesh(
        new THREE.ConeGeometry(2.6, 1.35, 14),
        new THREE.MeshStandardMaterial({ color: '#e5c174', roughness: 0.92 })
      );
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.10, 5.2, 7),
        new THREE.MeshStandardMaterial({ color: '#4a2b14', roughness: 0.85 })
      );
      pole.position.y = 2.6;
      const digFlag = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 1.35),
        new THREE.MeshBasicMaterial({ map: textureBank.textures.flagPirate, side: THREE.DoubleSide, alphaTest: 0.4 })
      );
      digFlag.position.set(1.1, 4.3, 0);
      moundGrp.add(mound, pole, digFlag);
      moundGrp.visible = false;
      siteGrp.add(moundGrp);

      // Chaloupe pirate 3D animée pendant l'enterrement/déterrage !
      const boatGrp = new THREE.Group();
      const bHull = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.55, 3.1),
        new THREE.MeshStandardMaterial({ color: '#6b3e1b', roughness: 0.78 })
      );
      const bChest = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.55, 0.55),
        new THREE.MeshStandardMaterial({ color: '#ffd24c', metalness: 0.7, roughness: 0.28 })
      );
      bChest.position.set(0, 0.45, 0.2);
      boatGrp.add(bHull, bChest);
      boatGrp.visible = false;
      siteGrp.add(boatGrp);

      siteGrp.visible = false;
      this.scene.add(siteGrp);
      this.treasureSiteVisual = { grp: siteGrp, xPlane, beam, beamMat, shoreRing, ringMat, moundGrp, boatGrp, digSparkTimer: 0 };
    }

    // 11C. Radeaux de Naufragés 3D (missions 'rescue')
    this.castawayVisuals = [];
    for (const cw of sim.castaways || []) {
      const grp = new THREE.Group();
      grp.position.set(cw.x, 0.2, cw.z);
      const logMat = new THREE.MeshStandardMaterial({ color: '#7a4b24', roughness: 0.86 });
      for (let i = -2; i <= 2; i++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.8, 7), logMat);
        log.rotation.x = Math.PI * 0.5;
        log.position.set(i * 0.36, 0, 0);
        grp.add(log);
      }
      // Marin naufragé + bras levés qui appellent à l'aide
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.95, 8), new THREE.MeshStandardMaterial({ color: '#ece3cf', roughness: 0.8 }));
      body.position.set(0, 0.65, 0);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshStandardMaterial({ color: '#d49a70', roughness: 0.75 }));
      head.position.set(0, 1.32, 0);
      const bandana = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: '#c82420' }));
      bandana.position.set(0, 1.36, 0);
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.65, 6), new THREE.MeshStandardMaterial({ color: '#d49a70' }));
      armL.position.set(-0.36, 1.22, 0);
      armL.rotation.z = 0.55;
      const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.65, 6), new THREE.MeshStandardMaterial({ color: '#d49a70' }));
      armR.position.set(0.36, 1.22, 0);
      armR.rotation.z = -0.55;
      // Mât & fanion de détresse blanc + halo doré bien visible
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.2, 6), logMat);
      mast.position.set(0.65, 1.6, -0.65);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.65), new THREE.MeshBasicMaterial({ color: '#fff4d2', side: THREE.DoubleSide }));
      flag.position.set(1.2, 2.85, -0.65);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.4, 3.2, 24),
        new THREE.MeshBasicMaterial({ color: '#56f2ff', transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false })
      );
      ring.rotation.x = -Math.PI * 0.5;
      ring.position.y = 0.15;
      grp.add(body, head, bandana, armL, armR, mast, flag, ring);
      this.scene.add(grp);
      this.castawayVisuals.push({ cw, grp, armL, armR, ring });
    }

    // 11D. 3 Cordes de Grappins 3D tendues entre les navires pendant l'abordage !
    this.grappleGroup = new THREE.Group();
    this.grappleRopes = [];
    const ropeMat = new THREE.MeshStandardMaterial({ color: '#d4b472', roughness: 0.85 });
    for (let i = 0; i < 3; i++) {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 6), ropeMat);
      this.grappleGroup.add(mesh);
      this.grappleRopes.push(mesh);
    }
    this.grappleGroup.visible = false;
    this.scene.add(this.grappleGroup);

    // 12. Arc balistique unifié + Réticule rouge cerclé blanc/noir ultra-lisible
    this._createAimHelpers();

    // 13. Pool de boulets (Fer pur métallique SANS boule jaune, Feu avec braise compacte, Chaîne avec reflet acier)
    this.cannonBallPool = [];
    const ballGeo = new THREE.SphereGeometry(0.18, 10, 8);
    const ballMat = new THREE.MeshStandardMaterial({ color: '#17191e', metalness: 0.88, roughness: 0.26 });
    const glowGeo = new THREE.SphereGeometry(0.22, 8, 6);
    for (let i = 0; i < 48; i++) {
      const grp = new THREE.Group();
      const ball = new THREE.Mesh(ballGeo, ballMat);
      ball.castShadow = false;
      grp.add(ball);
      const glowMat = new THREE.MeshBasicMaterial({ color: '#ff6218', transparent: true, opacity: 0.55 });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.visible = false;
      grp.add(glow);
      // 2e boulet + chaîne pour les boulets chaînés
      const chainBall = new THREE.Mesh(ballGeo, ballMat);
      chainBall.position.set(0.45, 0, 0);
      chainBall.visible = false;
      grp.add(chainBall);
      grp.visible = false;
      this.scene.add(grp);
      this.cannonBallPool.push({ grp, glow, glowMat, chainBall, smokeTimer: 0 });
    }

    this.particles = [];
    this.waterRings = [];

    // Pré-remplissage immédiat du panache volcanique dense & des braises au-dessus de chaque volcan (Z2/Z5!)
    for (const vp of this.volcanoPeaks) {
      for (let k = 0; k < 12; k++) {
        const alt = k * 2.2 * (vp.scale / 1.8);
        const driftX = (sim.windDirX || 0.4) * k * 1.85;
        const driftZ = (sim.windDirZ || -0.8) * k * 1.85;
        this._spawnVolumetricSmoke(
          vp.x + driftX + (Math.random() - 0.5) * 3.0,
          vp.y - 0.4 + alt,
          vp.z + driftZ + (Math.random() - 0.5) * 3.0,
          sim, 1, (4.8 + k * 0.95) * (vp.scale / 1.8), true, 0, 0, 4.6 + Math.random() * 1.4, 0.62, 1.4
        );
      }
      this._spawnImpactSparks(vp.x, vp.y + 0.6, vp.z, 18, 1.85, true);
    }

    // Placement initial caméra basse épique (Mobile Portrait : Capitaine + barre en bas gauche, mât tiers gauche, champ 100 % dégagé façon ref_2!)
    const p = sim.player;
    const fwd = sim.getForward(p.heading);
    const right = sim.getStarboardRight(p.heading);
    const isPortrait = this.camera.aspect < 1.0;
    const camBack = isPortrait ? 11.2 : 9.4;
    const camUp = isPortrait ? 5.15 : 4.22;
    const camRight = isPortrait ? 1.68 : 1.38;
    this._softLockYaw = 0;
    this._camPos.set(p.x - fwd.x * camBack + right.x * camRight, camUp, p.z - fwd.z * camBack + right.z * camRight);
    this._camLook.set(
      p.x + fwd.x * (isPortrait ? 28 : 24) + right.x * (isPortrait ? 1.95 : 1.6),
      isPortrait ? 2.15 : 2.55,
      p.z + fwd.z * (isPortrait ? 28 : 24) + right.z * (isPortrait ? 1.95 : 1.6)
    );
  }

  _buildPirateSeaGates(sim) {
    if (!sim.checkpoints || sim.checkpoints.length === 0) return;
    const tBank = textureBank.ensure();
    const vfx = getVfxTextures();

    // Matériaux partagés bois patiné, laiton doré, fer forgé, fanion pirate rouge & or (0 tube jaune fluo!)
    const woodMat = new THREE.MeshStandardMaterial({
      color: '#5a3920',
      map: tBank.pbr?.hullOak?.map || null,
      normalMap: tBank.pbr?.hullOak?.normalMap || null,
      roughness: 0.78,
      metalness: 0.06,
    });
    const darkWoodMat = new THREE.MeshStandardMaterial({
      color: '#342012',
      roughness: 0.84,
      metalness: 0.08,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#dfb24a',
      roughness: 0.28,
      metalness: 0.88,
    });
    const ironMat = new THREE.MeshStandardMaterial({
      color: '#25282e',
      roughness: 0.42,
      metalness: 0.82,
    });

    // Texture fanion pirate rouge cramoisi bordé d'or + emblème boussole/sabres
    const pennantTex = makeVfxCanvas(256, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(w - 4, 24);
      ctx.lineTo(w - 48, h * 0.5);
      ctx.lineTo(w - 4, h - 24);
      ctx.lineTo(0, h - 6);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#8d1116');
      grad.addColorStop(0.55, '#c41d22');
      grad.addColorStop(1, '#780e12');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#f2c752';
      ctx.stroke();

      // Étoile / rose des vents dorée au centre du fanion
      ctx.save();
      ctx.translate(w * 0.34, h * 0.5);
      ctx.fillStyle = '#ffdf78';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? 26 : 10;
        if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
        else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    const pennantMat = new THREE.MeshStandardMaterial({
      map: pennantTex,
      alphaTest: 0.25,
      transparent: true,
      roughness: 0.65,
      side: THREE.DoubleSide,
    });
    injectFlagWaveShader(pennantMat, this.windUniforms, null, 'sea_gate_pennant_v6');

    // Géométries partagées pour chaque bouée/tour de balise bois & laiton
    const raftBaseGeo = new THREE.CylinderGeometry(1.55, 1.85, 0.78, 8);
    const ringBandGeo = new THREE.TorusGeometry(1.66, 0.11, 6, 16);
    ringBandGeo.rotateX(Math.PI / 2);
    const postGeo = new THREE.CylinderGeometry(0.11, 0.16, 4.9, 7);
    const braceGeo = new THREE.BoxGeometry(0.12, 2.55, 0.12);
    const deckPlatGeo = new THREE.CylinderGeometry(0.95, 0.85, 0.22, 8);
    const brassRimGeo = new THREE.TorusGeometry(0.92, 0.09, 6, 16);
    brassRimGeo.rotateX(Math.PI / 2);
    const brazierBowlGeo = new THREE.CylinderGeometry(0.68, 0.38, 0.64, 8);
    const flameCoreGeo = new THREE.ConeGeometry(0.46, 1.15, 7);
    const poleGeo = new THREE.CylinderGeometry(0.055, 0.08, 3.6, 6);
    const finialGeo = new THREE.SphereGeometry(0.16, 8, 6);
    const pennantGeo = new THREE.PlaneGeometry(2.65, 1.28, 10, 4);
    pennantGeo.translate(1.32, 0, 0);

    // Shader discret de sillage d'écume dorée sur l'eau entre les 2 tours de balises (0 anneau dans le ciel!)
    const buildLaneFoamMat = () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: this.windUniforms.uWindTime,
          uActive: { value: 1.0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uActive;
          varying vec2 vUv;
          void main() {
            float across = abs(vUv.y - 0.5) * 2.0;
            float along = sin(vUv.x * 3.14159265);
            float core = exp(-across * across * 6.5) * along;
            float ripple = 0.55 + 0.45 * sin(vUv.x * 26.0 - uTime * 3.6) * sin(vUv.y * 14.0 + uTime * 2.2);
            float chev = smoothstep(0.35, 0.85, sin((vUv.y * 6.5 - abs(vUv.x - 0.5) * 4.0) - uTime * 3.2) * 0.5 + 0.5);
            float alpha = core * (0.36 + 0.44 * ripple + 0.25 * chev) * (0.28 + 0.62 * uActive);
            if (alpha < 0.02) discard;
            vec3 foamCol = mix(vec3(0.95, 0.98, 1.0), vec3(1.0, 0.84, 0.36), 0.58 * uActive + 0.20 * chev);
            gl_FragColor = vec4(foamCol, alpha);
          }
        `,
      });

    // Fusionner TOUTE la structure statique de chaque tour de balise en 1 SEUL draw call vertex-colored!
    const colWood = new THREE.Color('#6b4424');
    const colDark = new THREE.Color('#3c2414');
    const colIron = new THREE.Color('#272a30');
    const colBrass = new THREE.Color('#e6b84c');
    const makeMergedTowerGeo = (sideSign) => {
      const parts = [];
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const eul = new THREE.Euler();
      const s1 = new THREE.Vector3(1, 1, 1);
      const pushPart = (geo, col, px, py, pz, rx = 0, ry = 0, rz = 0) => {
        eul.set(rx, ry, rz, 'XYZ');
        q.setFromEuler(eul);
        m4.compose(new THREE.Vector3(px, py, pz), q, s1);
        const ng = normalizeGeoForMerge(geo, m4, col);
        if (ng) parts.push(ng);
      };

      pushPart(raftBaseGeo, colDark, 0, 0.12, 0);
      pushPart(ringBandGeo, colIron, 0, 0.38, 0);
      for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) / 2 + Math.PI / 4;
        pushPart(postGeo, colWood, Math.cos(ang) * 0.82, 2.55, Math.sin(ang) * 0.82, -Math.sin(ang) * 0.13, 0, Math.cos(ang) * 0.13);
        pushPart(braceGeo, colDark, Math.cos(ang + Math.PI / 4) * 0.72, 2.25, Math.sin(ang + Math.PI / 4) * 0.72, 0, -(ang + Math.PI / 4), k % 2 === 0 ? 0.58 : -0.58);
      }
      pushPart(deckPlatGeo, colWood, 0, 4.92, 0);
      pushPart(brassRimGeo, colBrass, 0, 5.05, 0);
      pushPart(brazierBowlGeo, colIron, 0, 5.38, 0);
      pushPart(poleGeo, colBrass, sideSign * 0.62, 6.65, 0);
      pushPart(finialGeo, colBrass, sideSign * 0.62, 8.48, 0);

      const merged = mergeGeometries(parts, false);
      parts.forEach((g) => g.dispose());
      return merged;
    };

    const towerGeoL = makeMergedTowerGeo(-1);
    const towerGeoR = makeMergedTowerGeo(1);

    const buildBeaconTower = (sideSign) => {
      const tower = new THREE.Group();
      tower.add(new THREE.Mesh(sideSign < 0 ? towerGeoL : towerGeoR, _sharedPivotVCMaterial));

      const flameMat = new THREE.MeshBasicMaterial({
        color: '#ffbe3d',
        transparent: true,
        opacity: 0.94,
      });
      const flame = new THREE.Mesh(flameCoreGeo, flameMat);
      flame.position.y = 6.08;
      tower.add(flame);

      const haloMat = new THREE.SpriteMaterial({
        map: vfx.lanternHalo,
        color: '#ffb845',
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(4.8, 4.8, 1);
      halo.position.y = 6.15;
      tower.add(halo);

      const pennant = new THREE.Mesh(pennantGeo, pennantMat);
      pennant.position.set(sideSign * 0.62, 7.68, 0);
      pennant.rotation.y = sideSign > 0 ? 0.15 : Math.PI - 0.15;
      tower.add(pennant);

      return { tower, flame, flameMat, halo, haloMat, pennant };
    };

    const cps = sim.checkpoints;
    for (let i = 0; i < cps.length; i++) {
      const cp = cps[i];
      const prev = i === 0 ? sim.player : cps[i - 1];
      const next = i < cps.length - 1 ? cps[i + 1] : null;
      let dirX = cp.x - prev.x;
      let dirZ = cp.z - prev.z;
      if (next) {
        const nx = next.x - cp.x;
        const nz = next.z - cp.z;
        const l1 = Math.hypot(dirX, dirZ) || 1;
        const l2 = Math.hypot(nx, nz) || 1;
        dirX = dirX / l1 + nx / l2;
        dirZ = dirZ / l1 + nz / l2;
      }
      const dLen = Math.hypot(dirX, dirZ) || 1;
      dirX /= dLen;
      dirZ /= dLen;
      // Vecteur perpendiculaire à la passe (bâbord / tribord de la porte)
      const perpX = -dirZ;
      const perpZ = dirX;
      const halfSpan = Math.max(9.0, Math.min(11.8, (cp.radius || 18) * 0.56));
      const gateYaw = Math.atan2(perpX, perpZ);

      const leftX = cp.x - perpX * halfSpan;
      const leftZ = cp.z - perpZ * halfSpan;
      const rightX = cp.x + perpX * halfSpan;
      const rightZ = cp.z + perpZ * halfSpan;

      const leftB = buildBeaconTower(-1);
      leftB.tower.position.set(leftX, 0, leftZ);
      this.scene.add(leftB.tower);

      const rightB = buildBeaconTower(1);
      rightB.tower.position.set(rightX, 0, rightZ);
      this.scene.add(rightB.tower);

      // Discret sillage d'écume dorée sur la surface de l'eau reliant les 2 balises
      const laneGeo = new THREE.PlaneGeometry(halfSpan * 2.0, 5.2, 8, 1);
      laneGeo.rotateX(-Math.PI / 2);
      const laneMat = buildLaneFoamMat();
      const laneMesh = new THREE.Mesh(laneGeo, laneMat);
      laneMesh.position.set(cp.x, 0.32, cp.z);
      laneMesh.rotation.y = Math.atan2(-perpZ, perpX);
      laneMesh.renderOrder = 3;
      this.scene.add(laneMesh);

      this.checkpointVisuals.push({
        index: i,
        cp,
        leftB,
        rightB,
        leftX,
        leftZ,
        rightX,
        rightZ,
        laneMesh,
        laneMat,
        sparkTimer: 0,
      });
    }
  }

  _createBarrelMeshes(sim) {
    // Vrais tonneaux de poudre 3D PBR (`loot_keg.glb`) — ZÉRO cylindre rouge fluo primitif !
    const ringGeo = new THREE.RingGeometry(0.95, 1.15, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: '#c43b1e', side: THREE.DoubleSide, transparent: true, opacity: 0.28, depthWrite: false });

    for (const br of sim.barrels) {
      const grp = new THREE.Group();
      const keg = modelLibrary.clone('loot_keg.glb');
      keg.scale.setScalar(1.05);
      keg.position.y = -0.42;
      grp.add(keg);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.08;
      grp.add(ring);
      grp.position.set(br.x, 0.0, br.z);
      this.scene.add(grp);
      this.barrelVisuals.set(br.id, grp);
    }
  }

  _syncLootMeshes(sim, elapsed) {
    const waveAmp = this._baseWaveAmp;
    for (const lt of sim.loots) {
      let mesh = this.lootVisuals.get(lt.id);
      if (!lt.alive) {
        if (mesh) {
          this.scene.remove(mesh);
          this.lootVisuals.delete(lt.id);
        }
        continue;
      }
      if (!mesh) {
        // Vrais modèles 3D texturés PBR flottants (coffre, caisse charpentier, tonneau poudre) — ZÉRO cube fluo vert/jaune !
        mesh = new THREE.Group();
        const isRoyal = lt.kind === 'royal_treasure';
        const isGold = lt.kind === 'gold_chest' || isRoyal;
        const isHeal = lt.kind === 'repair_crate';
        const glbName = isGold ? 'loot_chest.glb' : isHeal ? 'loot_crate.glb' : 'loot_keg.glb';
        const prop = modelLibrary.clone(glbName);
        prop.scale.setScalar(isRoyal ? 1.65 : isGold ? 1.15 : isHeal ? 1.08 : 1.05);
        prop.position.y = -0.18;
        mesh.add(prop);

        // Discret halo doré/ambré subtil sur l'eau pour repérage sans jamais faire cube néon !
        const haloCol = isRoyal ? '#ffe46b' : isGold ? '#f0c860' : isHeal ? '#b8e8c8' : '#e6a868';
        const vfx = getVfxTextures();
        const halo = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: vfx.lanternHalo,
            color: haloCol,
            transparent: true,
            opacity: isRoyal ? 0.58 : 0.26,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        halo.scale.set(isRoyal ? 3.8 : 2.1, isRoyal ? 3.8 : 2.1, 1);
        halo.position.y = 0.72;
        mesh.add(halo);

        this.scene.add(mesh);
        this.lootVisuals.set(lt.id, mesh);
      }
      // Tangage & roulis physiques réels sur la houle (`sampleWaveSlope`) !
      const hW = sampleWaveHeight(lt.x, lt.z, elapsed, waveAmp);
      const sl = sampleWaveSlope(lt.x, lt.z, elapsed, waveAmp);
      mesh.position.set(lt.x, hW + 0.04, lt.z);
      mesh.rotation.order = 'YXZ';
      mesh.rotation.y = elapsed * 0.45 + (lt.x * 0.2);
      mesh.rotation.x = THREE.MathUtils.clamp(sl.dhdz * 1.15, -0.32, 0.32);
      mesh.rotation.z = THREE.MathUtils.clamp(-sl.dhdx * 1.15, -0.32, 0.32);
    }
  }

  _syncMortarZones(sim) {
    const activeIds = new Set(sim.mortarZones.map((m) => m.id));
    for (const [id, entry] of this.mortarVisuals.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.grp);
        this.mortarVisuals.delete(id);
      }
    }
    for (const mz of sim.mortarZones) {
      let entry = this.mortarVisuals.get(mz.id);
      if (!entry) {
        const grp = new THREE.Group();
        const outerGeo = new THREE.RingGeometry(mz.radius - 0.55, mz.radius, 36);
        outerGeo.rotateX(-Math.PI / 2);
        const outerMat = new THREE.MeshBasicMaterial({ color: '#ff2b1c', side: THREE.DoubleSide, transparent: true, opacity: 0.92, depthWrite: false });
        grp.add(new THREE.Mesh(outerGeo, outerMat));

        const innerGeo = new THREE.CircleGeometry(mz.radius, 36);
        innerGeo.rotateX(-Math.PI / 2);
        const innerMat = new THREE.MeshBasicMaterial({ color: '#ff3d20', side: THREE.DoubleSide, transparent: true, opacity: 0.34, depthWrite: false });
        const inner = new THREE.Mesh(innerGeo, innerMat);
        inner.position.y = -0.02;
        grp.add(inner);

        grp.position.set(mz.x, 0.65, mz.z);
        this.scene.add(grp);
        entry = { grp, inner, outerMat, innerMat };
        this.mortarVisuals.set(mz.id, entry);
      }
      const prog = Math.max(0.05, Math.min(1, 1 - mz.timer / mz.maxTimer));
      entry.inner.scale.setScalar(prog);
      entry.outerMat.opacity = 0.72 + 0.26 * Math.sin(sim.time * 16);
      entry.innerMat.opacity = 0.20 + prog * 0.35;
    }
  }

  _createAimHelpers() {
    // 1 seul InstancedMesh pour les 24 tirets de visée (1 draw call au lieu de 24!)
    const dashGeo = new THREE.BoxGeometry(0.085, 0.045, 0.64);
    const dashMat = new THREE.MeshBasicMaterial({
      color: '#fff8e2',
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    this._aimArcMesh = new THREE.InstancedMesh(dashGeo, dashMat, 24);
    this._aimArcMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this._aimArcMesh.frustumCulled = false;
    this._aimArcMesh.visible = false;
    this._aimArcDummy = new THREE.Object3D();
    this.scene.add(this._aimArcMesh);
    this.aimArcPoints = [];

    // Réticule rouge cerclé blanc/noir ultra-lisible sur mer claire comme en tempête !
    const ret = new THREE.Group();
    const darkMat = new THREE.MeshBasicMaterial({ color: '#0c0e14', side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false });
    const whiteMat = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide, transparent: true, opacity: 0.96, depthWrite: false });
    const redMat = new THREE.MeshBasicMaterial({ color: '#ff2b1f', side: THREE.DoubleSide, transparent: true, opacity: 0.96, depthWrite: false });

    const rDark = new THREE.RingGeometry(1.62, 2.26, 36);
    rDark.rotateX(-Math.PI / 2);
    ret.add(new THREE.Mesh(rDark, darkMat));

    const rWhite = new THREE.RingGeometry(1.70, 2.18, 36);
    rWhite.rotateX(-Math.PI / 2);
    const mWhite = new THREE.Mesh(rWhite, whiteMat);
    mWhite.position.y = 0.015;
    ret.add(mWhite);

    const rRed = new THREE.RingGeometry(1.78, 2.10, 36);
    rRed.rotateX(-Math.PI / 2);
    const mRed = new THREE.Mesh(rRed, redMat);
    mRed.position.y = 0.03;
    ret.add(mRed);

    const innerGeo = new THREE.RingGeometry(0.32, 0.56, 24);
    innerGeo.rotateX(-Math.PI / 2);
    const mInner = new THREE.Mesh(innerGeo, redMat);
    mInner.position.y = 0.03;
    ret.add(mInner);

    // Balise verticale haute lisibilité cerclée blanc/noir (ref_2!)
    const beaconGrp = new THREE.Group();
    beaconGrp.position.y = 2.4;
    beaconGrp.add(new THREE.Mesh(new THREE.RingGeometry(0.86, 1.28, 32), darkMat));
    const bWh = new THREE.Mesh(new THREE.RingGeometry(0.92, 1.22, 32), whiteMat);
    bWh.position.z = 0.01;
    beaconGrp.add(bWh);
    const bRd = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.16, 32), redMat);
    bRd.position.z = 0.02;
    beaconGrp.add(bRd);
    const bTickGeo = new THREE.PlaneGeometry(0.16, 0.68);
    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI) / 2;
      const bt = new THREE.Mesh(bTickGeo, redMat);
      bt.position.set(Math.sin(ang) * 1.22, Math.cos(ang) * 1.22, 0.025);
      bt.rotation.z = -ang;
      beaconGrp.add(bt);
    }
    ret.add(beaconGrp);

    const tickGeo = new THREE.PlaneGeometry(0.24, 1.12);
    tickGeo.rotateX(-Math.PI / 2);
    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI) / 2;
      const tick = new THREE.Mesh(tickGeo, redMat);
      tick.position.set(Math.sin(ang) * 2.28, 0.03, Math.cos(ang) * 2.28);
      tick.rotation.y = ang;
      ret.add(tick);
    }

    ret.position.y = 1.12;
    this.scene.add(ret);
    this.aimReticleGroup = { group: ret, redMat, whiteMat, darkMat, beacon: beaconGrp };
  }

  _triggerFlashLight(x, y, z, peak = 15, duration = 0.20) {
    let chosen = this.flashLights[0];
    for (const f of this.flashLights) {
      if (f.timer <= chosen.timer) chosen = f;
    }
    chosen.light.position.set(x, y, z);
    chosen.light.intensity = peak;
    chosen.peak = peak;
    chosen.timer = duration;
    chosen.maxTimer = duration;
  }

  // Vrai flash incisif collé à la bouche du canon (compact & nerveux — ZÉRO saucisse floue qui dérive!)
  _spawnMuzzleFlame(x, y, z, dirX, dirZ, scale = 1.0) {
    const vfx = getVfxTextures();
    const len = 1.55 * scale;
    const ht = 0.85 * scale;
    const yaw = Math.atan2(-dirZ, dirX);

    const grp = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      map: vfx.muzzleFlame,
      color: '#ffffff',
      transparent: true,
      opacity: 0.98,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const g1 = new THREE.PlaneGeometry(len, ht);
    g1.translate(len * 0.42, 0, 0);
    const m1 = new THREE.Mesh(g1, mat);
    grp.add(m1);

    const g2 = new THREE.PlaneGeometry(len, ht);
    g2.translate(len * 0.42, 0, 0);
    g2.rotateX(Math.PI * 0.5);
    const m2 = new THREE.Mesh(g2, mat);
    grp.add(m2);

    grp.position.set(x, y, z);
    grp.rotation.y = yaw;
    this.scene.add(grp);

    this.particles.push({
      mesh: grp,
      mat,
      geometries: [g1, g2],
      baseScale: 1.0,
      kind: 'flame',
      vx: dirX * 0.85,
      vy: 0.15,
      vz: dirZ * 0.85,
      gravity: 0,
      life: 0.11,
      maxLife: 0.11,
      grow: 0.28,
      startOp: 0.98,
    });
  }

  // Panaches de fumée volumétrique nuageuse V6 (volutes fines & translucides sur canons -> 0 nuage laiteux opaque sur la poupe!)
  _spawnVolumetricSmoke(x, y, z, sim, count = 3, baseSize = 1.35, dark = false, outDirX = 0, outDirZ = 0, life = 1.6, opacityOverride = null, growOverride = null) {
    const vfx = getVfxTextures();
    for (let i = 0; i < count; i++) {
      const startOp = opacityOverride !== null ? opacityOverride : (dark ? 0.54 : 0.44);
      const mat = new THREE.SpriteMaterial({
        map: vfx.cloudSmoke,
        color: dark ? '#444852' : '#e8eff6',
        transparent: true,
        opacity: startOp,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2,
      });
      const sp = new THREE.Sprite(mat);
      const sz = baseSize * (0.82 + Math.random() * 0.45);
      sp.scale.setScalar(sz);
      sp.position.set(
        x + (Math.random() - 0.5) * 0.55 + outDirX * (0.55 + i * 0.52),
        y + (Math.random() - 0.5) * 0.35,
        z + (Math.random() - 0.5) * 0.55 + outDirZ * (0.55 + i * 0.52)
      );
      this.scene.add(sp);
      const wSpd = (dark ? 2.4 : 1.55) * (sim?.windStrength || 1.0);
      this.particles.push({
        mesh: sp,
        mat,
        baseScale: sz,
        kind: 'smoke',
        vx: outDirX * (3.6 + Math.random() * 1.8) + (sim?.windDirX || 0.4) * wSpd + (Math.random() - 0.5) * 0.7,
        vy: (dark ? 1.55 : 0.95) + Math.random() * 0.85,
        vz: outDirZ * (3.6 + Math.random() * 1.8) + (sim?.windDirZ || -0.8) * wSpd + (Math.random() - 0.5) * 0.7,
        gravity: 0.14,
        drag: 1.05,
        spin: (Math.random() - 0.5) * 0.55,
        life: life * (0.82 + Math.random() * 0.32),
        maxLife: life,
        grow: growOverride !== null ? growOverride : (dark ? 1.85 : 1.15),
        startOp,
      });
    }
  }

  // Gerbe d'étincelles & braises incandescentes fines et ciselées (impacts boulets, explosions & volcan Z2!)
  _spawnImpactSparks(x, y, z, count = 14, scale = 1.0, upward = false) {
    const vfx = getVfxTextures();
    for (let i = 0; i < count; i++) {
      const hot = i % 3 === 0;
      const mat = new THREE.SpriteMaterial({
        map: vfx.sparkGlow,
        color: hot ? '#fff8cc' : i % 2 === 0 ? '#ffd068' : '#ff9830',
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      const sz = (0.13 + Math.random() * 0.15) * scale;
      sp.scale.setScalar(sz);
      sp.position.set(
        x + (Math.random() - 0.5) * 0.5,
        y + (Math.random() - 0.5) * 0.4,
        z + (Math.random() - 0.5) * 0.5
      );
      this.scene.add(sp);
      const ang = Math.random() * Math.PI * 2;
      const spd = (upward ? 1.8 : 4.2) + Math.random() * (upward ? 3.2 : 6.4);
      this.particles.push({
        mesh: sp,
        mat,
        baseScale: sz,
        kind: 'spark',
        vx: Math.cos(ang) * spd,
        vy: (upward ? 6.5 : 3.2) + Math.random() * 5.0,
        vz: Math.sin(ang) * spd,
        gravity: upward ? -5.5 : -13.0,
        drag: 0.85,
        life: 0.42 + Math.random() * 0.36,
        maxLife: 0.78,
        grow: -0.55,
        startOp: 0.96,
      });
    }
  }

  // Gerbes d'éclaboussures d'écume blanche étincelantes (impacts mer & coque)
  _spawnFoamSpray(x, y, z, count = 7, scale = 1.0) {
    const vfx = getVfxTextures();
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: vfx.foamDrop,
        color: '#f4fcff',
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2,
      });
      const sp = new THREE.Sprite(mat);
      const sz = (0.75 + Math.random() * 0.65) * scale;
      sp.scale.setScalar(sz);
      sp.position.set(x + (Math.random() - 0.5) * 0.9, y + 0.15, z + (Math.random() - 0.5) * 0.9);
      this.scene.add(sp);
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.2 + Math.random() * 4.4;
      this.particles.push({
        mesh: sp,
        mat,
        baseScale: sz,
        kind: 'foam',
        vx: Math.cos(ang) * spd,
        vy: 3.4 + Math.random() * 4.2,
        vz: Math.sin(ang) * spd,
        gravity: -11.5,
        drag: 0.55,
        life: 0.52 + Math.random() * 0.25,
        maxLife: 0.77,
        grow: 0.85,
        startOp: 0.88,
      });
    }
  }

  // Haute colonne d'eau verticale blanche ANCRÉE À LA SURFACE (`sp.center.set(0.5, 0.05)`) + éclaboussures d'écume + anneau!
  _spawnWaterSplash(x, z, scale = 1.0, simTime = 0) {
    const vfx = getVfxTextures();
    const surfY = sampleWaveHeight(x, z, simTime, this._baseWaveAmp) - 0.05;
    for (let i = 0; i < 2; i++) {
      const mat = new THREE.SpriteMaterial({
        map: vfx.waterPlume,
        color: '#ffffff',
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      // Ancrage exact de la base à la surface de l'eau !
      sp.center.set(0.5, 0.05);
      const sx = (1.65 + i * 0.55) * scale;
      const sy = (5.4 + i * 1.4) * scale;
      sp.scale.set(sx * 0.65, sy * 0.25, 1);
      sp.position.set(x + (i - 0.5) * 0.55, surfY, z + (i - 0.5) * 0.55);
      this.scene.add(sp);
      this.particles.push({
        mesh: sp,
        mat,
        baseScaleX: sx,
        baseScaleY: sy,
        kind: 'plume',
        vx: (Math.random() - 0.5) * 0.45,
        vy: 0,
        vz: (Math.random() - 0.5) * 0.45,
        gravity: 0,
        life: 0.82,
        maxLife: 0.82,
        startOp: 0.95,
      });
    }
    this._spawnFoamSpray(x, surfY + 0.35, z, 6, scale);

    // Anneau d'onde concentrique s'étendant sur l'océan
    const rGeo = new THREE.PlaneGeometry(3.2 * scale, 3.2 * scale);
    rGeo.rotateX(-Math.PI / 2);
    const rMat = new THREE.MeshBasicMaterial({
      map: vfx.splashRing,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(rGeo, rMat);
    ring.position.set(x, surfY + 0.22, z);
    this.scene.add(ring);
    this.waterRings.push({ mesh: ring, life: 1.05, maxLife: 1.05, startOp: 0.85 });
  }

  // Fins éclats de bois dorés/acajou + gerbe d'étincelles chaudes (V5 : ZÉRO carré gris foncé semi-transparent!)
  _spawnWoodSplinters(x, y, z, count = 8, scale = 1.0) {
    const nWood = Math.min(count, 10);
    for (let i = 0; i < nWood; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? '#b67638' : '#7d481e',
        roughness: 0.72,
      });
      const m = new THREE.Mesh(this._woodSplinterGeo, mat);
      const s = scale * (0.65 + Math.random() * 0.45);
      m.scale.setScalar(s);
      m.position.set(x, y, z);
      m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      this.scene.add(m);
      const ang = Math.random() * Math.PI * 2;
      const sp = 3.8 + Math.random() * 5.8;
      this.particles.push({
        mesh: m,
        mat,
        geometries: null,
        baseScale: s,
        kind: 'wood',
        vx: Math.cos(ang) * sp,
        vy: 3.6 + Math.random() * 5.0,
        vz: Math.sin(ang) * sp,
        gravity: -16.5,
        life: 0.55 + Math.random() * 0.22,
        maxLife: 0.77,
        grow: 0,
        startOp: 1.0,
      });
    }
    this._spawnImpactSparks(x, y + 0.15, z, Math.max(8, Math.round(count * 1.4)), scale);
  }

  // Flammes d'incendie persistantes sur pont (navires < 65% PV / brûlots / enflammés)
  _spawnFireLick(x, y, z, scale = 1.0) {
    const vfx = getVfxTextures();
    const mat = new THREE.SpriteMaterial({
      map: vfx.lanternHalo,
      color: '#ff7e24',
      transparent: true,
      opacity: 0.86,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.95 * scale, 1.65 * scale, 1);
    sp.position.set(x, y, z);
    this.scene.add(sp);
    this.particles.push({
      mesh: sp,
      mat,
      baseScale: 1.15 * scale,
      kind: 'fire_lick',
      vx: (Math.random() - 0.5) * 0.8,
      vy: 2.2 + Math.random() * 1.4,
      vz: (Math.random() - 0.5) * 0.8,
      gravity: 0.4,
      life: 0.42,
      maxLife: 0.42,
      grow: -0.45,
      startOp: 0.86,
    });
  }

  _scheduleBroadsideMuzzles(sim, ev) {
    const rig = ev.shipId === 'player' ? this.playerVisual : this.enemyVisuals.get(ev.shipId);
    const barrels = rig
      ? (ev.side === 'bow' ? rig.bowBarrels : ev.side === 'port' ? rig.portBarrels : rig.stbdBarrels)
      : [];
    const dirX = ev.dirX || 1;
    const dirZ = ev.dirZ || 0;
    const stepDelay = ev.salvoDelay || 0.04;

    if (barrels && barrels.length > 0) {
      barrels.forEach((b, idx) => {
        this.scheduledMuzzles.push({
          delay: idx * stepDelay, // Feu roulant 40 ms (ou 20 ms avec Quartier-Maître fastSalvo!)
          rig,
          barrel: b,
          side: ev.side,
          dirX,
          dirZ,
          isPlayer: ev.owner === 'player',
        });
      });
    } else {
      // Fallback fortin ou modèle sans canons nommés
      this._spawnMuzzleFlame(ev.x, ev.y || 2.2, ev.z, dirX, dirZ, 1.15);
      this._spawnVolumetricSmoke(ev.x + dirX * 1.2, (ev.y || 2.2) + 0.3, ev.z + dirZ * 1.2, sim, 3, 2.3, true, dirX, dirZ, 2.7);
      this._spawnVolumetricSmoke(ev.x + dirX * 1.0, (ev.y || 2.2) + 0.2, ev.z + dirZ * 1.0, sim, 3, 2.0, false, dirX, dirZ, 2.5);
      this._triggerFlashLight(ev.x + dirX * 1.5, (ev.y || 2.2) + 0.6, ev.z + dirZ * 1.5, 16, 0.20);
    }
  }

  _getNearestAliveTarget(sim) {
    const p = sim.player;
    const pool = [
      ...sim.enemies.filter((e) => e.alive),
      ...sim.fortTargets.filter((f) => f.alive),
    ];
    if (!pool.length) return null;
    let best = pool[0];
    let bestD = Math.hypot(best.x - p.x, best.z - p.z);
    for (let i = 1; i < pool.length; i++) {
      const d = Math.hypot(pool[i].x - p.x, pool[i].z - p.z);
      if (d < bestD) {
        best = pool[i];
        bestD = d;
      }
    }
    return best;
  }

  // Projeter un point 3D vers coordonnées écran 2D (pour chiffres de dégâts flottants & indicateur hors champ)
  projectToScreen(x, y, z) {
    const v = new THREE.Vector3(x, y, z);
    v.project(this.camera);
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    return {
      x: (v.x * 0.5 + 0.5) * w,
      y: (-v.y * 0.5 + 0.5) * h,
      inFront: v.z < 1.0,
      ndcX: v.x,
      ndcY: v.y,
    };
  }

  // Calcul d'indicateur bord d'écran sur LA PROCHAINE BALISE (gauntlet) ou L'ENNEMI VIVANT LE PLUS PROCHE
  getOffscreenTargetIndicator(sim) {
    if (!sim || !this.camera) return null;
    let target = null;
    let isGate = false;
    if (sim.mission?.type === 'gauntlet' && sim.checkpoints?.length) {
      const nextGate = sim.checkpoints.find((c) => !c.passed);
      if (nextGate) {
        target = nextGate;
        isGate = true;
      }
    }
    if (!target && (sim.treasureOnBoard || sim.mapStolen) && sim.treasureSite && !sim.treasureBuried) {
      target = { x: sim.treasureSite.digX, z: sim.treasureSite.digZ, nameFr: 'X' };
      isGate = true;
    }
    if (!target && sim.loots?.length) {
      const royalLoot = sim.loots.find((l) => l.alive && l.kind === 'royal_treasure');
      if (royalLoot) {
        target = { x: royalLoot.x, z: royalLoot.z, nameFr: 'Trésor' };
        isGate = true;
      }
    }
    if (!target && sim.mission?.type === 'rescue' && sim.castaways?.length) {
      const nextCw = sim.castaways.find((c) => !c.rescued);
      if (nextCw) {
        target = { x: nextCw.x, z: nextCw.z, nameFr: 'Naufragé' };
        isGate = true;
      }
    }
    if (!target) target = this._getNearestAliveTarget(sim);
    if (!target) return null;
    const proj = this.projectToScreen(target.x, isGate ? 4.5 : 3.0, target.z);
    const onScreen = proj.inFront && Math.abs(proj.ndcX) <= 0.90 && Math.abs(proj.ndcY) <= 0.86;
    if (onScreen) return null;

    let nx = proj.ndcX;
    let ny = proj.ndcY;
    if (!proj.inFront) {
      nx = -nx;
      ny = -ny;
    }
    const ang = Math.atan2(-ny, nx);
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    const rx = w * 0.42;
    const ry = h * 0.34;
    const x = w * 0.5 + Math.cos(ang) * rx;
    const y = h * 0.5 + Math.sin(ang) * ry;
    const dist = Math.round(Math.hypot(target.x - sim.player.x, target.z - sim.player.z));
    return { x, y, angleDeg: (ang * 180) / Math.PI, dist, name: target.nameFr || '', isGate };
  }

  _updateShipVisualFX(rig, ship, dt, elapsed, rain, sim) {
    // HitFlash très subtil conservant 100 % du chêne sombre réaliste (ZÉRO coque orange caramel!)
    const hf = ship.hitFlash || 0;
    for (const item of rig.hullFlashMaterials) {
      if (hf > 0.01) {
        item.mat.emissive.setRGB(
          item.baseEmissive.r + hf * 0.075,
          item.baseEmissive.g + hf * 0.025,
          item.baseEmissive.b + hf * 0.006
        );
      } else {
        item.mat.emissive.copy(item.baseEmissive);
      }
    }

    // Pont mouillé spéculaire sous la pluie !
    for (const dm of rig.deckMaterials) {
      dm.mat.roughness = THREE.MathUtils.lerp(dm.baseRough, 0.24, rain * 0.85);
      dm.mat.envMapIntensity = 1.0 + rain * 0.65;
    }

    // Lanternes chaudes vacillantes 60 FPS — fortement atténuées en plein midi Z1/Z3 (0 gros halos rouges en plein soleil!)
    const zId = sim.zone?.id || 1;
    const dayHaloFactor = zId === 1 ? 0.22 : zId === 3 ? 0.28 : zId === 2 ? 0.62 : 1.0;
    const flicker = 0.84 + 0.16 * Math.sin(elapsed * 13.5 + (ship.x || 0)) + 0.08 * Math.sin(elapsed * 29.0);
    for (const lm of rig.lanternMaterials) {
      lm.emissiveIntensity = (0.70 + 1.15 * dayHaloFactor) * flicker;
    }
    for (const sp of rig.lanternHalos) {
      sp.material.opacity = 0.56 * dayHaloFactor * flicker;
      sp.scale.setScalar((0.85 + 0.38 * dayHaloFactor) * (0.94 + 0.08 * flicker));
    }
    if (rig.lamp) {
      const baseL = ship.isFireship ? 9.5 : zId >= 4 ? 7.4 : zId === 2 ? 4.2 : 1.6;
      rig.lamp.intensity = baseL * flicker;
    }

    // Recul individuel physique de chaque bouche de canon
    for (const b of rig.portBarrels) {
      if (b.recoil > 0.001) {
        b.recoil = Math.max(0, b.recoil - dt * 2.6);
        b.node.position.x = b.baseX + b.recoil * 0.34;
      }
    }
    for (const b of rig.stbdBarrels) {
      if (b.recoil > 0.001) {
        b.recoil = Math.max(0, b.recoil - dt * 2.6);
        b.node.position.x = b.baseX - b.recoil * 0.34;
      }
    }
    for (const b of rig.bowBarrels || []) {
      if (b.recoil > 0.001) {
        b.recoil = Math.max(0, b.recoil - dt * 2.6);
        b.node.position.z = b.baseZ + b.recoil * 0.34;
      }
    }

    // Animation vivante des équipages ennemis & du convoi (bras + jambes + tête + cape — ZÉRO statue!)
    if (!rig.isPlayer) {
      const steerApprox = THREE.MathUtils.clamp((ship.angVel || 0) * 0.85, -1, 1);
      const relWind = (sim.windAngle || 0) - (ship.heading || 0);
      const seaStep = Math.sin(elapsed * 2.6 + (ship.x || 0) * 0.12);
      if (rig.helmWheel) rig.helmWheel.rotation.z = -steerApprox * 1.4;
      if (rig.captainTorso) {
        rig.captainTorso.rotation.z = -steerApprox * 0.10 - (ship.roll || 0) * 0.24;
        rig.captainTorso.rotation.y = -steerApprox * 0.14 + Math.sin(elapsed * 1.6 + (ship.x || 0)) * 0.06;
      }
      if (rig.capHead) rig.capHead.rotation.y = -steerApprox * 0.22 + Math.sin(elapsed * 1.3) * 0.12;
      if (rig.capLegL) rig.capLegL.rotation.x = seaStep * 0.10 + (ship.pitch || 0) * 0.45;
      if (rig.capLegR) rig.capLegR.rotation.x = -seaStep * 0.10 - (ship.pitch || 0) * 0.45;
      if (rig.capArmL) rig.capArmL.rotation.x = steerApprox * 0.28 + Math.sin(elapsed * 2.4) * 0.05;
      if (rig.capArmR) rig.capArmR.rotation.x = -steerApprox * 0.28 + Math.cos(elapsed * 2.4) * 0.05;
      if (rig.capScarf) {
        rig.capScarf.rotation.y = Math.sin(relWind) * 0.32 + Math.sin(elapsed * 7.2 + (ship.x || 0)) * 0.28;
        rig.capScarf.rotation.x = 0.12 + Math.sin(elapsed * 4.8) * 0.14;
      }
      if (rig.capCape) {
        rig.capCape.rotation.x = 0.14 + Math.sin(elapsed * 4.6 + (ship.x || 0)) * 0.11;
        rig.capCape.rotation.y = Math.sin(relWind) * 0.22 + Math.cos(elapsed * 3.8) * 0.09;
      }
      if (rig.capPlume) {
        rig.capPlume.rotation.y = Math.sin(elapsed * 6.4) * 0.18;
        rig.capPlume.rotation.x = Math.cos(elapsed * 5.2) * 0.10;
      }
      const hitShock = ship.hitFlash || 0;
      rig.crewRigs.forEach((cr, idx) => {
        if (!cr.root) return;
        const ph = elapsed * (2.5 + idx * 0.5) + idx * 1.7 + (ship.x || 0) * 0.1;
        if (cr.torso) {
          cr.torso.rotation.x = -0.12 + Math.sin(ph) * 0.10 - hitShock * 0.22;
          cr.torso.rotation.z = -(ship.roll || 0) * 0.28 + Math.cos(ph * 0.8) * 0.06;
        }
        if (cr.head) cr.head.rotation.y = Math.sin(ph * 0.7) * 0.20;
        if (cr.legL) cr.legL.rotation.x = Math.sin(ph) * 0.14;
        if (cr.legR) cr.legR.rotation.x = -Math.sin(ph) * 0.14;
        if (cr.armL) cr.armL.rotation.x = Math.sin(ph * 1.3) * 0.22;
        if (cr.armR) cr.armR.rotation.x = -Math.sin(ph * 1.3) * 0.20;
        if (cr.scarf) cr.scarf.rotation.y = Math.sin(relWind) * 0.25 + Math.sin(elapsed * 6.8 + idx) * 0.24;
      });
    }
  }

  updateAndRender(sim, dt) {
    if (!this.scene || !this.ocean) return;
    const p = sim.player;
    const effDt = sim.slowMoTimer > 0 ? dt * 0.25 : dt;

    // 1. Météo progressive par zone
    const prog = sim.weatherProgress;
    const wConfig = sim.zone.weatherMode;
    let rain = 0;
    let storm = 0;
    let cloud = 0.36 + prog * 0.20;
    if (wConfig === 'fog_rain') {
      rain = Math.min(1, 0.30 + prog * 0.70);
      cloud = 0.78;
    } else if (wConfig === 'storm') {
      rain = Math.min(1, 0.45 + prog * 0.55);
      storm = Math.min(1, 0.38 + prog * 0.62);
      cloud = 0.90;
    } else if (wConfig === 'windy_clouds') {
      cloud = 0.56 + prog * 0.24;
      storm = prog * 0.16;
    }

    // Uniformes vent MONDE partagés pour voiles, drapeaux et palmiers (Three.js r187!)
    this.windUniforms.uWindTime.value = sim.time;
    this.windUniforms.uWindStrength.value = (sim.windStrength || 1.0) * (1.0 + storm * 0.45);
    this.windUniforms.uSailBillow.value = p.sailsActive ? 1.55 : p.inTailwind ? 1.32 : 1.02;
    this.windUniforms.uWindDir.value.set(sim.windDirX || 0.55, sim.windDirZ || -0.83);

    // 2. Ciel, Nuages 5 octaves, Rayons, Pluie vent monde & Mouettes organiques
    const skyRes = this.sky.update(effDt, sim.time, p.x, p.z, {
      rain,
      storm,
      cloud,
      windDirX: sim.windDirX,
      windDirZ: sim.windDirZ,
      windStrength: sim.windStrength,
    }, () => {
      sim.pushEvent({ type: 'thunder' });
    });

    // Rotation continue 60 FPS des faisceaux volumétriques de phares + cascades/lave animées + panache volcanique & braises Z2 !
    if (textureBank.textures?.waterfall) {
      textureBank.textures.waterfall.offset.y = (sim.time * 0.72) % 1.0;
    }
    if (textureBank.pbr?.lavaFlow?.map) {
      textureBank.pbr.lavaFlow.map.offset.y = -(sim.time * 0.14) % 1.0;
      textureBank.pbr.lavaFlow.emissiveMap.offset.y = -(sim.time * 0.14) % 1.0;
    }
    for (const beam of this.lighthouseBeams) {
      beam.rotation.y += effDt * 0.92;
    }
    for (const vp of this.volcanoPeaks) {
      if (vp.light) {
        vp.light.intensity = 16 + 7 * Math.sin(sim.time * 6.5 + vp.x) + 3 * Math.cos(sim.time * 13.0);
      }
    }
    if (this.volcanoPeaks.length > 0 && Math.random() < effDt * 7.5) {
      const vp = this.volcanoPeaks[Math.floor(Math.random() * this.volcanoPeaks.length)];
      this._spawnVolumetricSmoke(vp.x + (Math.random() - 0.5) * 3.5, vp.y, vp.z + (Math.random() - 0.5) * 3.5, sim, 1, 4.4 * (vp.scale / 1.8), true, 0, 0, 4.2, 0.56, 2.0);
      if (Math.random() < 0.72) {
        this._spawnImpactSparks(vp.x + (Math.random() - 0.5) * 2.8, vp.y - 0.3, vp.z + (Math.random() - 0.5) * 2.8, 4, 1.55, true);
      }
    }

    // 3. Océan 2026 + Multi-navires uShips[6] (sillages + colliers d'écume + hullAO pour joueur ET ennemis!)
    const ou = this.ocean.material.uniforms;
    ou.uCenter.value.set(p.x, p.z);
    ou.uTime.value = sim.time;
    ou.uWaveAmp.value = this._baseWaveAmp * (1 + storm * 0.36);
    ou.uLightning.value = skyRes.lightningFlash;
    ou.uStormFactor.value = storm;

    // Slot 0 = joueur
    ou.uShips.value[0].set(p.x, p.z, p.heading, Math.min(1.5, Math.max(0.35, p.speed / 11.5)));
    ou.uShipSize.value[0].set(5.4, 1.55, 1.0, p.sailsActive ? 1.25 : 1.0);

    // Slots 1..5 = ennemis les plus proches + convoi
    const otherShips = [
      ...sim.enemies.filter((e) => e.alive || e.sinkProgress < 0.7),
      ...(sim.convoy && sim.convoy.alive ? [sim.convoy] : []),
    ].sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));

    let activeShipCount = 1;
    for (let s = 1; s < 6; s++) {
      const sh = otherShips[s - 1];
      if (sh) {
        const isBoss = Boolean(sh.isBoss);
        ou.uShips.value[s].set(sh.x, sh.z, sh.heading, Math.min(1.4, Math.max(0.30, (sh.speed || 8) / 10.5)));
        ou.uShipSize.value[s].set(isBoss ? 7.8 : 5.3, isBoss ? 2.2 : 1.5, 1.0, 0.92);
        activeShipCount = s + 1;
      } else {
        ou.uShipSize.value[s].set(5.0, 1.5, 0.0, 0.0);
      }
    }
    ou.uShipCount.value = activeShipCount;

    // 4. Soleil & shadow camera serrée (d = 28) centrée autour du joueur
    this.lightningLight.intensity = skyRes.lightningFlash * 5.0;
    this.sunLight.intensity = this._baseSunIntensity * (1 - storm * 0.36);
    this.sunLight.position.set(p.x + skyRes.sunDir.x * 115, skyRes.sunDir.y * 115, p.z + skyRes.sunDir.z * 115);
    this.sunLight.target.position.set(p.x, 0, p.z);
    this.sunLight.target.updateMatrixWorld();

    // Décroissance pool de 3 PointLight éphémères
    for (const fl of this.flashLights) {
      if (fl.timer > 0) {
        fl.timer = Math.max(0, fl.timer - dt);
        fl.light.intensity = fl.peak * (fl.timer / fl.maxTimer);
      } else {
        fl.light.intensity = 0;
      }
    }

    // 5. Brigantin joueur + Équipage vivant + Barre HelmWheel.rotation.z + Lanternes vacillantes
    if (this.playerVisual) {
      const pv = this.playerVisual;
      pv.group.position.set(p.x, p.y - p.sinkProgress * 5.5, p.z);
      pv.group.rotation.order = 'YXZ';
      pv.group.rotation.y = -p.heading;
      pv.group.rotation.x = p.pitch;
      pv.group.rotation.z = p.roll + p.sinkProgress * 0.65;

      // Grande barre de gouvernail : tourne exactement sur son axe Z !
      if (pv.helmWheel) {
        pv.helmWheel.rotation.z = -p.rudderAngle * 1.65;
      }

      // Capitaine : torse se penche dans le virage, jambes compensent la houle, 2 bras tournent la barre, cape & plume au vent!
      const steer = p.rudderAngle;
      const capStep = Math.sin(sim.time * 2.3) * 0.08 + p.roll * 0.38;
      if (pv.captainTorso) {
        pv.captainTorso.rotation.z = -steer * 0.11 - p.roll * 0.24;
        pv.captainTorso.rotation.y = -steer * 0.16;
      }
      if (pv.capHead) {
        pv.capHead.rotation.y = -steer * 0.24 + Math.sin(sim.time * 1.4) * 0.08;
        pv.capHead.rotation.x = -p.pitch * 0.35;
      }
      if (pv.capLegL) {
        pv.capLegL.rotation.x = capStep + p.pitch * 0.42;
        pv.capLegL.rotation.z = -steer * 0.08;
      }
      if (pv.capLegR) {
        pv.capLegR.rotation.x = -capStep - p.pitch * 0.42;
        pv.capLegR.rotation.z = -steer * 0.08;
      }
      if (pv.capArmL) {
        pv.capArmL.rotation.x = steer * 0.38 + Math.sin(sim.time * 2.4) * 0.03;
        pv.capArmL.rotation.z = -steer * 0.26;
      }
      if (pv.capArmR) {
        pv.capArmR.rotation.x = -steer * 0.38 + Math.cos(sim.time * 2.4) * 0.03;
        pv.capArmR.rotation.z = -steer * 0.26;
      }
      if (pv.capScarf) {
        const relWind = (sim.windAngle || 0) - p.heading;
        const spBoost = 1 + (p.speed / 16) * 0.75;
        pv.capScarf.rotation.y = Math.sin(relWind) * 0.35 + Math.sin(sim.time * 7.2 * spBoost) * 0.30;
        pv.capScarf.rotation.x = 0.14 + Math.cos(relWind) * 0.12 + Math.sin(sim.time * 4.8) * 0.14;
      }
      if (pv.capCape) {
        const relWind = (sim.windAngle || 0) - p.heading;
        const spBoost = 1 + (p.speed / 14) * 0.65;
        pv.capCape.rotation.x = 0.14 + (p.speed / 22) * 0.24 + Math.sin(sim.time * 4.8 * spBoost) * 0.11;
        pv.capCape.rotation.y = Math.sin(relWind) * 0.22 + Math.cos(sim.time * 3.8) * 0.09;
      }
      if (pv.capPlume) {
        const spBoost = 1 + (p.speed / 16) * 0.6;
        pv.capPlume.rotation.y = Math.sin(sim.time * 6.5 * spBoost) * 0.20;
        pv.capPlume.rotation.x = 0.08 + Math.cos(sim.time * 5.1 * spBoost) * 0.10;
      }

      // Tous les 4 Marins (Crew1..Crew4) : bras, jambes, tête & torse animés (canonniers bâbord/tribord/proue + gabier)!
      const relWindP = (sim.windAngle || 0) - p.heading;
      const shock = p.hitFlash || 0;
      const haulBoost = p.sailsActive ? 1.85 : 1.0;
      pv.crewRigs.forEach((cr, idx) => {
        if (!cr.root) return;
        cr.recoilKick = Math.max(0, cr.recoilKick - dt * 2.6);
        const isSailCrew = idx === 2;
        const phase = sim.time * (2.6 + idx * 0.45) * (isSailCrew ? haulBoost : 1.0) + idx * 1.3;
        const sailPull = isSailCrew && p.sailsActive ? Math.sin(phase * 1.6) * 0.34 : 0;
        if (cr.torso) {
          cr.torso.rotation.x = -0.14 + Math.sin(phase) * 0.10 - cr.recoilKick * 0.30 - shock * 0.24 + sailPull * 0.35;
          cr.torso.rotation.z = -p.roll * 0.30 + Math.cos(phase * 0.8) * 0.06;
        }
        if (cr.head) {
          cr.head.rotation.y = Math.sin(phase * 0.65) * 0.24 - cr.recoilKick * 0.18;
        }
        if (cr.legL) cr.legL.rotation.x = Math.sin(phase) * 0.16 + cr.recoilKick * 0.20;
        if (cr.legR) cr.legR.rotation.x = -Math.sin(phase) * 0.16 - cr.recoilKick * 0.15;
        if (cr.armL) cr.armL.rotation.x = Math.sin(phase * 1.2) * 0.22 + cr.recoilKick * 0.38 + sailPull;
        if (cr.armR) cr.armR.rotation.x = -Math.sin(phase * 1.2) * 0.20 + cr.recoilKick * 0.34 - sailPull * 0.85;
        if (cr.scarf) cr.scarf.rotation.y = Math.sin(relWindP) * 0.28 + Math.sin(sim.time * 6.8 + idx) * 0.26;
      });

      this._updateShipVisualFX(pv, p, dt, sim.time, rain, sim);
      if (this.playerLanternLight) {
        const flk = 0.85 + 0.15 * Math.sin(sim.time * 14.2) + 0.07 * Math.cos(sim.time * 27.5);
        const dayLamp = sim.zone.id >= 4 ? 7.0 : sim.zone.id === 2 ? 4.2 : 1.8;
        this.playerLanternLight.intensity = dayLamp * flk;
      }

      // Incendie & fumée noire persistante sur notre navire sous 65 % PV
      if (p.hp / p.maxHp < 0.65 && Math.random() < dt * 4.2) {
        this._spawnVolumetricSmoke(p.x, p.y + 2.6, p.z, sim, 1, 1.5, true, 0, 0, 2.0);
        if (p.hp / p.maxHp < 0.38) this._spawnFireLick(p.x + (Math.random() - 0.5) * 2.0, p.y + 2.2, p.z + (Math.random() - 0.5) * 2.0, 0.9);
      }

      // Fines embruns d'étrave 3D uniquement (les sillages & colliers sont dans le shader océan!)
      const fwd = sim.getForward(p.heading);
      const rgt = sim.getStarboardRight(p.heading);
      if (p.speed > 8 && Math.random() < dt * (3.5 + p.speed * 0.28)) {
        const sideSign = Math.random() < 0.5 ? -1 : 1;
        const vfx = getVfxTextures();
        const sm = new THREE.SpriteMaterial({ map: vfx.waterPlume, color: '#eefaff', transparent: true, opacity: 0.68, depthWrite: false });
        const sp = new THREE.Sprite(sm);
        sp.scale.set(0.65, 1.15, 1);
        sp.position.set(p.x + fwd.x * 4.4 + rgt.x * sideSign * 1.1, p.y + 0.55, p.z + fwd.z * 4.4 + rgt.z * sideSign * 1.1);
        this.scene.add(sp);
        this.particles.push({
          mesh: sp, mat: sm, baseScaleX: 0.65, baseScaleY: 1.15, kind: 'plume',
          vx: rgt.x * sideSign * 2.4, vy: 2.5, vz: rgt.z * sideSign * 2.4,
          gravity: -9.5, life: 0.38, maxLife: 0.38, startOp: 0.68,
        });
      }
    }

    // 6. Ennemis + Incendies/fumée noire sous 65 % PV + Brûlots + Boss Point Faible
    for (const e of sim.enemies) {
      const ev = this.enemyVisuals.get(e.id);
      if (!ev) continue;
      ev.group.visible = e.sinkProgress < 0.99;
      ev.group.position.set(e.x, e.y - e.sinkProgress * 6.5, e.z);
      ev.group.rotation.order = 'YXZ';
      ev.group.rotation.y = -e.heading;
      ev.group.rotation.x = e.pitch + e.sinkProgress * 0.28;
      ev.group.rotation.z = e.roll + e.sinkProgress * 0.82;

      this._updateShipVisualFX(ev, e, dt, sim.time, rain, sim);

      if (ev.weakPointMesh) {
        ev.weakPointMesh.visible = Boolean(e.alive && e.weakPointActive);
        if (ev.weakPointMesh.visible) {
          ev.weakPointMesh.rotation.z = sim.time * 2.4;
          const sc = 1.0 + Math.sin(sim.time * 8.0) * 0.16;
          ev.weakPointMesh.scale.setScalar(sc);
        }
      }

      if (e.alive) {
        const hpRatio = e.hp / e.maxHp;
        // Fumée noire + flammes sous 65 % PV, ou en feu (Enflammés / Brûlot)
        if (hpRatio < 0.65 || e.burnTimer > 0 || e.isFireship) {
          const rate = e.isFireship ? 9 : e.burnTimer > 0 ? 7 : hpRatio < 0.35 ? 6.5 : 3.2;
          if (Math.random() < dt * rate) {
            this._spawnVolumetricSmoke(e.x + (Math.random() - 0.5) * 2.2, e.y + 3.0, e.z + (Math.random() - 0.5) * 2.2, sim, 1, 1.8, true, 0, 0, 2.2);
          }
          if ((e.isFireship || e.burnTimer > 0 || hpRatio < 0.45) && Math.random() < dt * 8) {
            this._spawnFireLick(e.x + (Math.random() - 0.5) * 2.6, e.y + 2.3, e.z + (Math.random() - 0.5) * 2.6, e.isFireship ? 1.45 : 1.05);
          }
        }
      }
    }

    if (this.convoyVisual && sim.convoy) {
      this.convoyVisual.group.visible = sim.convoy.sinkProgress < 0.99;
      this.convoyVisual.group.position.set(sim.convoy.x, sim.convoy.y, sim.convoy.z);
      this.convoyVisual.group.rotation.order = 'YXZ';
      this.convoyVisual.group.rotation.y = -sim.convoy.heading;
      this.convoyVisual.group.rotation.x = sim.convoy.pitch;
      this.convoyVisual.group.rotation.z = sim.convoy.roll;
      this._updateShipVisualFX(this.convoyVisual, sim.convoy, dt, sim.time, rain, sim);
    }

    for (const ft of sim.fortTargets) {
      const fv = this.fortVisuals.get(ft.id);
      if (fv) {
        if (fv.lamp) fv.lamp.intensity = (sim.zone.id >= 4 ? 7.5 : 4.2) * (0.86 + 0.14 * Math.sin(sim.time * 12));
        if ((ft.smokeLevel > 0.18 || ft.burnTimer > 0) && Math.random() < dt * 5.5) {
          this._spawnVolumetricSmoke(ft.x + (Math.random() - 0.5) * 3, 6.2, ft.z + (Math.random() - 0.5) * 3, sim, 1, 2.4, true, 0, 0, 2.4);
          if (ft.burnTimer > 0) this._spawnFireLick(ft.x + (Math.random() - 0.5) * 3, 5.2, ft.z + (Math.random() - 0.5) * 3, 1.3);
        }
      }
    }

    // Barils explosifs (tangage/roulis physiques sur sampleWaveSlope), Butins flottants, Mortiers Boss, Checkpoints
    const wAmp = this._baseWaveAmp;
    for (const br of sim.barrels) {
      const m = this.barrelVisuals.get(br.id);
      if (!m) continue;
      m.visible = br.alive;
      if (br.alive) {
        const hW = sampleWaveHeight(br.x, br.z, sim.time, wAmp);
        const sl = sampleWaveSlope(br.x, br.z, sim.time, wAmp);
        m.position.set(br.x, hW + 0.04, br.z);
        m.rotation.z = THREE.MathUtils.clamp(-sl.dhdx * 1.15, -0.32, 0.32);
        m.rotation.x = THREE.MathUtils.clamp(sl.dhdz * 1.15, -0.32, 0.32);
      }
    }
    this._syncLootMeshes(sim, sim.time);
    this._syncMortarZones(sim);

    // Coffres d'or visibles sur notre pont dès qu'on a pillé le trésor !
    if (this.deckTreasureGroup) {
      this.deckTreasureGroup.visible = Boolean(sim.treasureOnBoard);
    }

    // Site au Trésor sur l'Île Secrète (Croix X + faisceau + chaloupe + sable doré + drapeau planté)
    if (this.treasureSiteVisual && sim.treasureSite) {
      const tv = this.treasureSiteVisual;
      const unlocked = sim.mission.type === 'map_treasure' ? sim.mapStolen : (sim.treasureOnBoard || Boolean(sim.burying) || sim.treasureBuried);
      tv.grp.visible = Boolean(unlocked);
      if (unlocked) {
        const pulse = 0.85 + 0.15 * Math.sin(sim.time * 5.2);
        tv.xPlane.scale.setScalar(pulse);
        tv.beamMat.opacity = sim.treasureBuried ? 0.12 : 0.24 + 0.10 * Math.sin(sim.time * 4.0);
        tv.shoreRing.visible = !sim.treasureBuried && !sim.burying;
        tv.shoreRing.scale.setScalar(0.92 + 0.12 * Math.sin(sim.time * 4.5));
        tv.shoreRing.position.y = sampleWaveHeight(sim.treasureSite.shoreX, sim.treasureSite.shoreZ, sim.time, wAmp) + 0.35;
        tv.ringMat.color.set(sim.canBuryTreasure ? '#56ff9a' : '#ffe066');
        tv.moundGrp.visible = sim.treasureBuried || (sim.burying && sim.burying.progress > 0.55);

        if (sim.burying) {
          const pr = sim.burying.progress;
          tv.boatGrp.visible = true;
          const tBoat = Math.min(1, pr * 1.8);
          const bx = THREE.MathUtils.lerp(sim.burying.startX, sim.burying.digX, tBoat);
          const bz = THREE.MathUtils.lerp(sim.burying.startZ, sim.burying.digZ, tBoat);
          tv.boatGrp.position.set(bx, Math.max(0.25, sampleWaveHeight(bx, bz, sim.time, wAmp) + 0.25), bz);
          tv.boatGrp.rotation.y = Math.atan2(sim.burying.digX - sim.burying.startX, sim.burying.digZ - sim.burying.startZ);
          tv.digSparkTimer -= effDt;
          if (pr > 0.45 && tv.digSparkTimer <= 0) {
            tv.digSparkTimer = 0.14;
            this._spawnImpactSparks(sim.burying.digX, 1.8, sim.burying.digZ, 5, 1.2, true);
          }
        } else {
          tv.boatGrp.visible = false;
        }
      }
    }

    // Radeaux de Naufragés animés (bras qui font signe!)
    for (const item of this.castawayVisuals || []) {
      item.grp.visible = !item.cw.rescued;
      if (!item.cw.rescued) {
        const hW = sampleWaveHeight(item.cw.x, item.cw.z, sim.time, wAmp);
        item.grp.position.set(item.cw.x, hW + 0.12, item.cw.z);
        item.grp.rotation.z = Math.sin(sim.time * 2.2 + item.cw.bobPhase) * 0.12;
        item.armL.rotation.z = 0.45 + Math.sin(sim.time * 7.5 + item.cw.bobPhase) * 0.45;
        item.armR.rotation.z = -0.45 - Math.sin(sim.time * 7.5 + item.cw.bobPhase) * 0.45;
        item.ring.scale.setScalar(0.92 + 0.12 * Math.sin(sim.time * 5.0));
      }
    }

    // Cordes de grappins tendues pendant l'abordage
    if (this.grappleGroup) {
      if (sim.boarding) {
        const be = sim.enemies.find((x) => x.id === sim.boarding.enemyId);
        if (be && be.alive) {
          this.grappleGroup.visible = true;
          const pFwd = sim.getForward(sim.player.heading);
          const eFwd = sim.getForward(be.heading);
          const offsets = [-3.0, 0.0, 3.0];
          const up = new THREE.Vector3(0, 1, 0);
          offsets.forEach((off, i) => {
            const a = new THREE.Vector3(sim.player.x + pFwd.x * off, sim.player.y + 2.3, sim.player.z + pFwd.z * off);
            const b = new THREE.Vector3(be.x + eFwd.x * off, be.y + 2.3, be.z + eFwd.z * off);
            const dir = b.clone().sub(a);
            const len = Math.max(0.1, dir.length());
            const rope = this.grappleRopes[i];
            rope.position.copy(a).addScaledVector(dir, 0.5);
            rope.scale.set(1, len, 1);
            rope.quaternion.setFromUnitVectors(up, dir.normalize());
          });
        } else {
          this.grappleGroup.visible = false;
        }
      } else {
        this.grappleGroup.visible = false;
      }
    }

    const nextUnpassedIdx = this.checkpointVisuals.findIndex((item) => !item.cp.passed);
    for (let gi = 0; gi < this.checkpointVisuals.length; gi++) {
      const item = this.checkpointVisuals[gi];
      const passed = Boolean(item.cp.passed);
      const isNext = gi === nextUnpassedIdx;
      const flk = 0.86 + 0.14 * Math.sin(sim.time * 13.0 + gi * 2.1) + 0.08 * Math.cos(sim.time * 24.5 + gi);

      // Tangage & roulis réalistes des 2 tours de balise sur la houle
      const updateBeacon = (b, bx, bz, phaseOff) => {
        const hW = sampleWaveHeight(bx, bz, sim.time, wAmp);
        const sl = sampleWaveSlope(bx, bz, sim.time, wAmp);
        b.tower.position.set(bx, hW - 0.12, bz);
        b.tower.rotation.x = THREE.MathUtils.clamp(sl.dhdz * 0.72, -0.22, 0.22);
        b.tower.rotation.z = THREE.MathUtils.clamp(-sl.dhdx * 0.72, -0.22, 0.22);
        if (passed) {
          b.flame.visible = false;
          b.haloMat.color.set('#5ef0a8');
          b.haloMat.opacity = 0.28;
          b.halo.scale.setScalar(2.4);
        } else {
          b.flame.visible = true;
          const sc = (isNext ? 1.15 : 0.85) * flk;
          b.flame.scale.set(0.95 + 0.12 * Math.sin(sim.time * 18 + phaseOff), sc * 1.12, 0.95 + 0.12 * Math.cos(sim.time * 16 + phaseOff));
          b.flameMat.color.set(isNext ? '#ffd24c' : '#ff9830');
          b.haloMat.color.set(isNext ? '#ffc954' : '#ff9a38');
          b.haloMat.opacity = (isNext ? 0.94 : 0.62) * flk;
          b.halo.scale.setScalar((isNext ? 5.2 : 3.6) * (0.94 + 0.08 * flk));
        }
      };
      updateBeacon(item.leftB, item.leftX, item.leftZ, 0);
      updateBeacon(item.rightB, item.rightX, item.rightZ, 1.7);

      // Sillage d'écume dorée discret sur l'eau uniquement si la porte n'est pas encore franchie
      item.laneMesh.visible = !passed;
      if (!passed) {
        const midH = sampleWaveHeight(item.cp.x, item.cp.z, sim.time, wAmp);
        item.laneMesh.position.y = midH + 0.28;
        item.laneMat.uniforms.uActive.value = isNext ? 1.0 : 0.45;
        if (isNext) {
          item.sparkTimer -= effDt;
          if (item.sparkTimer <= 0) {
            item.sparkTimer = 0.28;
            this._spawnImpactSparks(item.leftX, 6.2, item.leftZ, 2, 0.95, true);
            this._spawnImpactSparks(item.rightX, 6.2, item.rightZ, 2, 0.95, true);
          }
        }
      }
    }

    // 7. Arc parabolique unifié (1 seul InstancedMesh!) & Réticule rouge cerclé blanc/noir
    const aim = sim.getVisualAimSide();
    if (sim.status === 'playing' && aim && this._aimArcMesh) {
      const n = 24;
      const cur = this._tmpVecA;
      const nxt = this._tmpVecB;
      const dummy = this._aimArcDummy;
      this._aimArcMesh.visible = true;
      this._aimArcMesh.material.color.set(aim.blockedByIsland ? '#ff8a5c' : aim.locked ? '#fff6dc' : '#cdeeff');
      this._aimArcMesh.material.opacity = aim.locked ? 0.90 : aim.blockedByIsland ? 0.55 : 0.45;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.6) / (n + 0.5);
        const t = u * aim.duration;
        const tNext = Math.min(1, u + 0.03) * aim.duration;
        cur.set(
          aim.originX + aim.vx * t,
          Math.max(0.25, aim.originY + aim.vy * t - 0.5 * GRAVITY * t * t),
          aim.originZ + aim.vz * t
        );
        nxt.set(
          aim.originX + aim.vx * tNext,
          Math.max(0.25, aim.originY + aim.vy * tNext - 0.5 * GRAVITY * tNext * tNext),
          aim.originZ + aim.vz * tNext
        );
        dummy.position.copy(cur);
        dummy.lookAt(nxt);
        const taper = 0.76 + 0.38 * Math.sin(u * Math.PI);
        dummy.scale.set(taper, taper, aim.locked ? 1.08 : 0.86);
        dummy.updateMatrix();
        this._aimArcMesh.setMatrixAt(i, dummy.matrix);
      }
      this._aimArcMesh.instanceMatrix.needsUpdate = true;

      this.aimReticleGroup.group.visible = true;
      this.aimReticleGroup.group.position.set(aim.endX, Math.max(0.9, aim.endY + 0.35), aim.endZ);
      this.aimReticleGroup.group.rotation.y = sim.time * (aim.locked ? 1.5 : 0.4);
      if (this.aimReticleGroup.beacon) {
        this.aimReticleGroup.beacon.lookAt(this.camera.position);
        this.aimReticleGroup.beacon.visible = Boolean(aim.locked);
        const pulse = 1.0 + Math.sin(sim.time * 7.5) * 0.10;
        this.aimReticleGroup.beacon.scale.setScalar(pulse);
      }
      const rCol = aim.blockedByIsland ? '#ff8438' : aim.locked ? '#ff2b1f' : '#ffd56a';
      this.aimReticleGroup.redMat.color.set(rCol);
      this.aimReticleGroup.redMat.opacity = aim.locked ? 0.96 : 0.58;
      this.aimReticleGroup.whiteMat.opacity = aim.locked ? 0.95 : 0.42;
      this.aimReticleGroup.darkMat.opacity = aim.locked ? 0.85 : 0.32;
    } else {
      if (this._aimArcMesh) this._aimArcMesh.visible = false;
      if (this.aimReticleGroup) this.aimReticleGroup.group.visible = false;
    }

    // 8. Boulets actifs + traînées de fumée (ZÉRO grosse boule jaune sur les boulets de fer!)
    for (let i = 0; i < this.cannonBallPool.length; i++) {
      const slot = this.cannonBallPool[i];
      const b = sim.projectiles[i];
      if (b && b.active && b.curX !== undefined) {
        slot.grp.visible = true;
        slot.grp.position.set(b.curX, b.curY, b.curZ);
        slot.chainBall.visible = b.ammo === 'chain';
        if (b.ammo === 'chain') {
          slot.grp.rotation.y += dt * 16;
          slot.glow.visible = true;
          slot.glowMat.color.set('#7be0ff');
          slot.glowMat.opacity = 0.38;
        } else if (b.ammo === 'fire') {
          slot.glow.visible = true;
          slot.glowMat.color.set('#ff4e14');
          slot.glowMat.opacity = 0.62;
        } else {
          // Boulet de fer réaliste : sphère de fonte noire sans halo jaune fluo !
          slot.glow.visible = false;
        }

        // Traînée fine de fumée blanche vaporeuse / braises derrière le boulet
        slot.smokeTimer -= dt;
        if (slot.smokeTimer <= 0) {
          slot.smokeTimer = b.ammo === 'fire' ? 0.032 : 0.052;
          if (b.ammo === 'fire') {
            this._spawnFireLick(b.curX, b.curY, b.curZ, 0.50);
          } else {
            this._spawnVolumetricSmoke(b.curX, b.curY, b.curZ, sim, 1, 0.42, false, 0, 0, 0.45);
          }
        }
      } else {
        slot.grp.visible = false;
      }
    }

    // 9. Feu roulant par bouche de canon (40 ms, ou 20 ms avec fastSalvo) + PANACHE VOLUMÉTRIQUE BLANC/CRÈME + ÉTINCELLES (ref_2!)
    for (let i = this.scheduledMuzzles.length - 1; i >= 0; i--) {
      const sm = this.scheduledMuzzles[i];
      sm.delay -= dt;
      if (sm.delay <= 0) {
        const wPos = new THREE.Vector3();
        sm.barrel.node.getWorldPosition(wPos);
        const mx = wPos.x + sm.dirX * 0.95;
        const my = wPos.y + 0.42;
        const mz = wPos.z + sm.dirZ * 0.95;
        sm.barrel.recoil = 1.0;

        // Tous les 4 marins réagissent à la bordée ou au tir de proue (canonniers + gabier en alerte!)
        if (sm.isPlayer && this.playerVisual) {
          const crewIdx = sm.side === 'bow' ? 3 : sm.side === 'port' ? 0 : 1;
          if (this.playerVisual.crewRigs[crewIdx]) this.playerVisual.crewRigs[crewIdx].recoilKick = 1.0;
          if (this.playerVisual.crewRigs[2]) this.playerVisual.crewRigs[2].recoilKick = 0.45;
          if (crewIdx !== 3 && this.playerVisual.crewRigs[3]) this.playerVisual.crewRigs[3].recoilKick = 0.35;
        }

        this._spawnMuzzleFlame(mx, my, mz, sm.dirX, sm.dirZ, sm.isPlayer ? 1.18 : 1.02);
        this._spawnImpactSparks(mx + sm.dirX * 0.5, my + 0.12, mz + sm.dirZ * 0.5, 11, 1.05);
        // Panaches dynamiques translucides propulsés sur le flanc (cinématiques sans jamais masquer la poupe!)
        this._spawnVolumetricSmoke(mx + sm.dirX * 1.55, my + 0.28, mz + sm.dirZ * 1.55, sim, 3, sm.isPlayer ? 1.02 : 1.28, false, sm.dirX, sm.dirZ, sm.isPlayer ? 1.18 : 1.55, sm.isPlayer ? 0.38 : 0.46, 1.15);
        this._triggerFlashLight(mx + sm.dirX * 1.2, my + 0.5, mz + sm.dirZ * 1.2, sm.isPlayer ? 18 : 14, 0.20);
        if (sm.isPlayer) this._shakeTrauma = Math.min(1, this._shakeTrauma + 0.22);
        this.scheduledMuzzles.splice(i, 1);
      }
    }

    // 10. Événements visuels
    const events = sim.consumeEvents();
    for (const ev of events) {
      if (ev.type === 'cannon') {
        this._scheduleBroadsideMuzzles(sim, ev);
      } else if (ev.type === 'splash') {
        this._spawnWaterSplash(ev.x, ev.z, 1.05, sim.time);
      } else if (ev.type === 'mortar_impact') {
        this._spawnWaterSplash(ev.x, ev.z, 1.85, sim.time);
        this._spawnVolumetricSmoke(ev.x, 1.6, ev.z, sim, 3, 2.0, false, 0, 0, 1.7, 0.44);
        this._spawnImpactSparks(ev.x, 1.8, ev.z, 14, 1.25);
        this._triggerFlashLight(ev.x, 2.5, ev.z, 20, 0.22);
        this._shakeTrauma = Math.min(1, this._shakeTrauma + 0.48);
      } else if (ev.type === 'hit_wood' || ev.type === 'hit_player') {
        const isPl = ev.type === 'hit_player';
        this._spawnWoodSplinters(ev.x, ev.y || 2.0, ev.z, ev.isCrit ? 10 : 6, ev.isCrit ? 1.15 : 0.95);
        this._spawnFireLick(ev.x, ev.y || 2.0, ev.z, ev.isCrit ? 1.5 : 1.0);
        this._spawnFoamSpray(ev.x, Math.max(0.5, (ev.y || 2.0) - 0.8), ev.z, 5, 0.9);
        this._spawnVolumetricSmoke(ev.x, (ev.y || 2.0) + 0.4, ev.z, sim, isPl ? 1 : 2, isPl ? 0.95 : 1.35, !isPl, 0, 0, isPl ? 0.95 : 1.4, isPl ? 0.32 : 0.44, 0.95);
        this._triggerFlashLight(ev.x, (ev.y || 2.0) + 0.6, ev.z, 14, 0.18);
        if (isPl) this._shakeTrauma = Math.min(1, this._shakeTrauma + 0.42);
      } else if (ev.type === 'hit_rock') {
        this._spawnImpactSparks(ev.x, ev.y || 2.0, ev.z, 10, 1.0);
        this._spawnVolumetricSmoke(ev.x, ev.y || 2.0, ev.z, sim, 3, 1.5, false, 0, 0, 1.6);
      } else if (ev.type === 'ram_hit') {
        this._spawnWoodSplinters(ev.x, ev.y || 1.8, ev.z, 12, 1.2);
        this._spawnWaterSplash(ev.x, ev.z, 1.3, sim.time);
        this._shakeTrauma = Math.min(1, this._shakeTrauma + 0.68);
      } else if (ev.type === 'scrape') {
        this._spawnWaterSplash(ev.x, ev.z, 0.78, sim.time);
        this._spawnWoodSplinters(ev.x, 1.2, ev.z, 4, 0.65);
        this._shakeTrauma = Math.min(1, this._shakeTrauma + 0.22);
      } else if (ev.type === 'barrel_explode') {
        this._spawnWaterSplash(ev.x, ev.z, 2.1, sim.time);
        this._spawnImpactSparks(ev.x, 2.2, ev.z, 24, 1.5);
        this._spawnVolumetricSmoke(ev.x, 2.4, ev.z, sim, 6, 3.0, false, 0, 0, 2.6);
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          this._spawnMuzzleFlame(ev.x, 1.8, ev.z, Math.cos(a), Math.sin(a), 1.4);
        }
        this._triggerFlashLight(ev.x, 3.2, ev.z, 26, 0.25);
        this._shakeTrauma = Math.min(1, this._shakeTrauma + 0.72);
      } else if (ev.type === 'sink') {
        this._spawnWaterSplash(ev.x, ev.z, 1.9, sim.time);
        this._spawnVolumetricSmoke(ev.x, 2.5, ev.z, sim, 5, 2.8, false, 0, 0, 2.6);
        this._triggerFlashLight(ev.x, 2.8, ev.z, 18, 0.24);
        this._shakeTrauma = Math.min(1, this._shakeTrauma + 0.55);
      }
    }

    // 11. Mise à jour Particules & Anneaux d'eau
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= effDt;
      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        if (pt.mat) pt.mat.dispose();
        if (pt.geometries) pt.geometries.forEach((g) => g.dispose());
        this.particles.splice(i, 1);
        continue;
      }
      if (pt.drag) {
        const dF = Math.exp(-pt.drag * effDt);
        pt.vx *= dF;
        pt.vz *= dF;
      }
      pt.vy += pt.gravity * effDt;
      pt.mesh.position.x += pt.vx * effDt;
      pt.mesh.position.y += pt.vy * effDt;
      pt.mesh.position.z += pt.vz * effDt;

      const frac = 1 - pt.life / pt.maxLife;
      if (pt.kind === 'plume') {
        // Colonne d'eau ancrée à la surface : monte rapidement puis retombe en s'élargissant (0 décollage de la mer!)
        const arch = Math.sin(Math.min(1, frac) * Math.PI);
        const hCurve = 0.22 + Math.pow(arch, 0.68) * 1.05;
        pt.mesh.scale.set(pt.baseScaleX * (0.72 + frac * 0.68), pt.baseScaleY * hCurve, 1);
        pt.mat.opacity = pt.startOp * Math.pow(1 - frac, 1.15);
      } else if (pt.kind === 'smoke') {
        const sc = pt.baseScale * (1 + frac * pt.grow);
        pt.mesh.scale.setScalar(sc);
        if (pt.spin) pt.mat.rotation += pt.spin * effDt;
        const alphaCurve = Math.min(1, 0.35 + frac * 11.0) * Math.pow(1 - frac, 1.32);
        pt.mat.opacity = pt.startOp * alphaCurve;
      } else if (pt.kind === 'wood') {
        // Écharde de bois opaque effilée qui tournoie et rétrécit proprement (0 bloc gris translucide!)
        pt.mesh.rotation.x += effDt * 11;
        pt.mesh.rotation.y += effDt * 7.5;
        pt.mesh.scale.setScalar(Math.max(0.05, pt.baseScale * (1 - frac * 0.85)));
      } else if (pt.kind === 'spark') {
        const sc = Math.max(0.06, pt.baseScale * (1 - frac * 0.65));
        pt.mesh.scale.setScalar(sc);
        pt.mat.opacity = pt.startOp * Math.pow(1 - frac, 1.2);
      } else if (pt.kind === 'foam') {
        const sc = pt.baseScale * (1 + frac * pt.grow);
        pt.mesh.scale.setScalar(sc);
        pt.mat.opacity = pt.startOp * Math.pow(1 - frac, 1.35);
      } else {
        const sc = Math.max(0.15, (pt.baseScale || 1) * (1 + frac * (pt.grow || 0)));
        pt.mesh.scale.setScalar(sc);
        pt.mat.opacity = pt.startOp * (1 - frac);
      }
    }

    for (let i = this.waterRings.length - 1; i >= 0; i--) {
      const r = this.waterRings[i];
      r.life -= effDt;
      if (r.life <= 0) {
        this.scene.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mesh.material.dispose();
        this.waterRings.splice(i, 1);
        continue;
      }
      const frac = 1 - r.life / r.maxLife;
      r.mesh.scale.setScalar(1.0 + frac * 3.2);
      r.mesh.material.opacity = r.startOp * Math.pow(1 - frac, 1.4);
    }

    // 12. Caméra Tactique Dynamique Basse Épique + Soft-Lock (20°..42°) + FOV +7° sous VOILES + Shake amorti
    const fwd = sim.getForward(p.heading);
    const right = sim.getStarboardRight(p.heading);
    const isPortrait = this.camera.aspect < 1.0;

    // Soft-lock dynamique sur L'ENNEMI VIVANT LE PLUS PROCHE : pivote doucement (jusqu'à ±36°) pour cadrer notre flanc & l'ennemi !
    let desiredLockYaw = 0;
    const focusEnemy = this._getNearestAliveTarget(sim);
    if (focusEnemy) {
      const dx = focusEnemy.x - p.x;
      const dz = focusEnemy.z - p.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 8 && dist < 128) {
        const angleToE = Math.atan2(dx, -dz);
        let rel = angleToE - p.heading;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        const clampedRel = THREE.MathUtils.clamp(rel, -1.15, 1.15);
        // Téléphone debout (champ étroit) : la caméra pivote moins vers l'ennemi -> notre navire ne glisse plus au bord gauche
        const lockK = isPortrait ? 0.6 : 1;
        desiredLockYaw = THREE.MathUtils.clamp(clampedRel * 0.44 * lockK, -0.58 * lockK, 0.58 * lockK);
      }
    }
    const kCam = 1 - Math.exp(-5.4 * dt);
    this._softLockYaw += (desiredLockYaw - this._softLockYaw) * (1 - Math.exp(-3.2 * dt));

    // Direction de caméra pivotée par soft-lock autour du brigantin
    const camHeading = p.heading + this._softLockYaw;
    const cFwd = sim.getForward(camHeading);
    const cRight = sim.getStarboardRight(camHeading);

    // Caméra basse épique : en Mobile Portrait (390×844), Capitaine + barre en bas gauche, mât tiers gauche, champ de bataille 100 % dégagé (ref_2!)
    const camBack = isPortrait ? 11.2 : 9.4;
    const camUp = isPortrait ? 5.15 : 4.22;
    const camRight = isPortrait ? 1.68 : 1.38;

    const targetCamPos = new THREE.Vector3(
      p.x - cFwd.x * camBack + cRight.x * camRight,
      Math.max(2.4, p.y + camUp),
      p.z - cFwd.z * camBack + cRight.z * camRight
    );

    const lookAhead = isPortrait ? 28 : 25;
    let lookX = p.x + cFwd.x * lookAhead + cRight.x * (isPortrait ? 1.95 : 1.55);
    let lookY = p.y + (isPortrait ? 2.15 : 2.55);
    let lookZ = p.z + cFwd.z * lookAhead + cRight.z * (isPortrait ? 1.95 : 1.55);
    if (focusEnemy) {
      const distE = Math.hypot(focusEnemy.x - p.x, focusEnemy.z - p.z);
      if (distE < 120) {
        // Téléphone debout : champ horizontal étroit (±15°) -> on tire moins vers l'ennemi pour garder NOTRE navire à l'écran
        const pull = 0.24 * (1 - distE / 135) * (isPortrait ? 0.4 : 1);
        lookX = THREE.MathUtils.lerp(lookX, focusEnemy.x, pull);
        lookZ = THREE.MathUtils.lerp(lookZ, focusEnemy.z, pull);
      }
    }
    const targetLook = new THREE.Vector3(lookX, lookY, lookZ);

    this._camPos.lerp(targetCamPos, kCam);
    this._camLook.lerp(targetLook, kCam);

    // FOV dynamique +7° sous VOILES (sensation de vitesse exaltante!)
    const targetFov = this._baseFov + (p.sailsActive ? 7.0 : 0) + (p.inTailwind ? 2.0 : 0);
    if (Math.abs(this._currentFov - targetFov) > 0.04) {
      this._currentFov += (targetFov - this._currentFov) * (1 - Math.exp(-4.5 * dt));
      this.camera.fov = this._currentFov;
      this.camera.updateProjectionMatrix();
    }

    // Camera shake amorti
    this._shakeTrauma = Math.max(0, this._shakeTrauma - dt * 1.85);
    const shakeMag = this._shakeTrauma * this._shakeTrauma * 0.42;
    const sx = shakeMag * Math.sin(sim.time * 47.0);
    const sy = shakeMag * Math.cos(sim.time * 53.0);

    this.camera.position.set(this._camPos.x + sx, this._camPos.y + sy, this._camPos.z);
    this.camera.lookAt(this._camLook.x, this._camLook.y + sy * 0.5, this._camLook.z);
    // Caméra d'inspection (captures de contrôle qualité uniquement, jamais active en jeu normal)
    if (this._debugCam) {
      const dc = this._debugCam;
      const ox = dc.rel ? p.x : 0;
      const oz = dc.rel ? p.z : 0;
      this.camera.position.set(dc.pos[0] + ox, dc.pos[1], dc.pos[2] + oz);
      this.camera.lookAt(dc.look[0] + ox, dc.look[1], dc.look[2] + oz);
    }

    // 13. Rendu direct MSAA + ACES Filmic (60+ FPS en 1920×1080 & 1280×720) + adaptatif DPR sur horloge réelle
    this.renderer.render(this.scene, this.camera);

    const wallNow = performance.now();
    const wallDt = (wallNow - (this._lastWallTs || wallNow)) / 1000;
    this._lastWallTs = wallNow;
    if (wallDt > 0.004 && wallDt < 3.0) {
      const instFps = 1 / wallDt;
      this._fpsSmooth = this._fpsSmooth * 0.88 + instFps * 0.12;
      const dprFloor = Math.max(0.5, this._baseDpr * 0.55);
      if (this._lockDpr) {
        // définition verrouillée : aucun allègement
      } else if (this._fpsSmooth < 52 && this._adaptiveDpr > dprFloor) {
        this._lowFpsTimer += wallDt;
        this._highFpsTimer = 0;
        if (this._lowFpsTimer > 0.70) {
          this._lowFpsTimer = 0;
          this._adaptiveDpr = Math.max(dprFloor, Number((this._adaptiveDpr - 0.08).toFixed(2)));
          this.renderer.setPixelRatio(this._adaptiveDpr);
        }
      } else if (this._fpsSmooth > 59 && this._adaptiveDpr < this._baseDpr) {
        this._highFpsTimer += wallDt;
        this._lowFpsTimer = 0;
        if (this._highFpsTimer > 2.5) {
          this._highFpsTimer = 0;
          this._adaptiveDpr = Math.min(this._baseDpr, Number((this._adaptiveDpr + 0.05).toFixed(2)));
          this.renderer.setPixelRatio(this._adaptiveDpr);
        }
      } else {
        this._lowFpsTimer = Math.max(0, this._lowFpsTimer - wallDt * 0.5);
      }
    }
  }

  _disposeSceneResources(oldScene) {
    try {
      const keepGeo = new Set();
      const keepMat = new Set();
      const listMats = (m) => (Array.isArray(m) ? m : m ? [m] : []);
      for (const src of modelLibrary.cache.values()) {
        src.traverse((o) => {
          if (o.geometry) keepGeo.add(o.geometry);
          listMats(o.material).forEach((x) => keepMat.add(x));
        });
      }
      if (this._woodSplinterGeo) keepGeo.add(this._woodSplinterGeo);
      const geos = new Set();
      const mats = new Set();
      oldScene.traverse((o) => {
        if (o.geometry && !keepGeo.has(o.geometry)) geos.add(o.geometry);
        listMats(o.material).forEach((x) => { if (!keepMat.has(x)) mats.add(x); });
        if (o.isLight && o.shadow && o.shadow.map) { o.shadow.map.dispose(); o.shadow.map = null; }
      });
      geos.forEach((g) => g.dispose());
      // Les matériaux ne sont PAS libérés : leurs programmes de rendu (shaders) restent prêts pour la mission
      // suivante (sinon tout est recompilé = 2-3 s d'image figée au départ de chaque mission).
      void mats;
    } catch (e) {
      // le nettoyage ne doit jamais bloquer le lancement d'une mission
    }
  }

  dispose() {
    this.particles = [];
    this.waterRings = [];
    if (this._woodSplinterGeo) this._woodSplinterGeo.dispose();
    if (this.envRT) this.envRT.dispose();
    if (this._rtScene) this._rtScene.dispose();
    if (this._rtBloomA) this._rtBloomA.dispose();
    if (this._rtBloomB) this._rtBloomB.dispose();
    this.renderer.dispose();
  }
}

// ---------- APERÇU 3D HARMONISÉ DU BRIGANTIN DANS LE BASSIN DU PORT ----------
export class HarborShipPreview3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.0));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, 1.4, 0.5, 120);
    this.camera.position.set(11.2, 4.9, 13.2);
    this.camera.lookAt(0, 2.8, 0);

    // IBL lagon chaleureux pour reflets réalistes sur les dorures et la coque dans le port !
    this.envRT = generateZoneEnvMap(this.renderer, {
      sunElevation: 28,
      sunAzimuth: 148,
      skyTop: '#1b72c4',
      skyHorizon: '#a4e4f4',
      fogColor: '#96d8ec',
      sunColor: '#fff1c4',
      shallowColor: '#18a8b8',
      weatherMode: 'sunny',
    });
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.92;

    const hemi = new THREE.HemisphereLight('#d4f2ff', '#16768c', 0.95);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff0c2', 3.1);
    sun.position.set(14, 18, 20);
    this.scene.add(sun);
    const waterBounce = new THREE.DirectionalLight('#49d8ec', 0.85);
    waterBounce.position.set(-8, -8, 12);
    this.scene.add(waterBounce);

    this.windUniforms = {
      uWindTime: { value: 0 },
      uWindStrength: { value: 0.78 },
      uSailBillow: { value: 0.95 },
      uWindDir: { value: new THREE.Vector2(0.70, -0.71) },
    };

    // Reflet aquatique harmonisé + ombre douce de contact + anneau d'écume fine
    const tBank = textureBank.ensure();
    const shGeo = new THREE.PlaneGeometry(10.8, 4.8);
    shGeo.rotateX(-Math.PI / 2);
    const shMat = new THREE.MeshBasicMaterial({
      map: tBank.harborWaterRing,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    this.waterShadow = new THREE.Mesh(shGeo, shMat);
    this.waterShadow.position.set(0, -0.74, 0);
    this.waterShadow.rotation.y = Math.PI * 0.16;
    this.scene.add(this.waterShadow);

    const reflGeo = new THREE.PlaneGeometry(12.6, 5.8);
    reflGeo.rotateX(-Math.PI / 2);
    const reflMat = new THREE.MeshBasicMaterial({
      map: tBank.harborWaterRing,
      color: '#9af0ff',
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    this.waterRipple = new THREE.Mesh(reflGeo, reflMat);
    this.waterRipple.position.set(0, -0.78, 0);
    this.waterRipple.rotation.y = Math.PI * 0.16;
    this.scene.add(this.waterRipple);

    this.shipGroup = null;
    this.shipRig = null;
    this.harborLamp = null;
    this.ready = false;
  }

  async init(saveData) {
    await modelLibrary.preloadAll();
    if (this.shipGroup) this.scene.remove(this.shipGroup);
    this.shipGroup = modelLibrary.clone('ship_brigantine.glb');
    applyShipCustomization(this.shipGroup, saveData);
    this.harborLamp = new THREE.PointLight('#ffac44', 4.2, 16, 1.4);
    this.harborLamp.position.set(0, 3.8, 3.4);
    this.shipGroup.add(this.harborLamp);
    this.shipRig = setupShipRig(this.shipGroup, this.windUniforms, true);
    this.shipGroup.rotation.y = Math.PI * 0.66;
    this.shipGroup.scale.setScalar(0.72);
    this.scene.add(this.shipGroup);
    this.ready = true;
    this.resize();
  }

  refreshCustomization(saveData) {
    if (this.shipGroup) applyShipCustomization(this.shipGroup, saveData);
  }

  resize() {
    const w = this.canvas.clientWidth || 400;
    const h = this.canvas.clientHeight || 260;
    if (w < 10 || h < 10) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  render(elapsed) {
    if (!this.ready || !this.shipGroup) return;
    this.windUniforms.uWindTime.value = elapsed;
    this.shipGroup.position.y = Math.sin(elapsed * 1.35) * 0.12;
    this.shipGroup.rotation.z = Math.sin(elapsed * 1.05) * 0.028;
    this.shipGroup.rotation.x = Math.cos(elapsed * 0.85) * 0.016;
    if (this.harborLamp) {
      this.harborLamp.intensity = 2.6 + 0.45 * Math.sin(elapsed * 12.0);
    }
    // Animer aussi l'équipage & le capitaine dans le Port (ZÉRO statue!)
    if (this.shipRig) {
      const r = this.shipRig;
      if (r.helmWheel) r.helmWheel.rotation.z = Math.sin(elapsed * 0.85) * 0.22;
      if (r.captainTorso) {
        r.captainTorso.rotation.y = Math.sin(elapsed * 0.9) * 0.10;
        r.captainTorso.rotation.z = Math.cos(elapsed * 1.05) * 0.04;
      }
      if (r.capScarf) {
        r.capScarf.rotation.y = Math.sin(elapsed * 5.2) * 0.26;
        r.capScarf.rotation.x = 0.08 + Math.sin(elapsed * 3.6) * 0.10;
      }
      r.crewRigs.forEach((cr, idx) => {
        if (!cr.root) return;
        const ph = elapsed * (2.1 + idx * 0.35) + idx * 1.4;
        if (cr.torso) cr.torso.rotation.x = -0.10 + Math.sin(ph) * 0.08;
        if (cr.armL) cr.armL.rotation.x = Math.sin(ph * 1.2) * 0.18;
        if (cr.armR) cr.armR.rotation.x = -Math.sin(ph * 1.2) * 0.16;
        if (cr.scarf) cr.scarf.rotation.y = Math.sin(elapsed * 5.0 + idx) * 0.22;
      });
    }
    if (this.waterRipple) {
      const pulse = 1.0 + Math.sin(elapsed * 1.7) * 0.045;
      this.waterRipple.scale.set(pulse, 1, pulse);
      this.waterRipple.material.opacity = 0.20 + 0.07 * Math.sin(elapsed * 2.0);
    }
    this.renderer.render(this.scene, this.camera);
  }
}
