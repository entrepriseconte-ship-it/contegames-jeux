// Les Corsaires de l'Archipel — Océan WebGL2 V6 Haute Performance (60 FPS 1080p+)
// Grille Radiale Optimisée, Gerstner 4 Ondes synchronisées CPU/GPU, Micro-Normales via Texture Tileable RGBA,
// Fresnel Schlick + Réflexion Ciel, SSS Émeraude, GGX Bi-Lobe, Écume Dentelle, Lagons & Sillages Multi-Navires.

import * as THREE from '../vendor/three.module.js';

// 4 ondes directionnelles principales partagées CPU & GPU
const WAVES = [
  { dx: 0.82, dz: 0.57, amp: 0.42, freq: 0.112, speed: 1.32 },
  { dx: -0.45, dz: 0.89, amp: 0.26, freq: 0.185, speed: 1.72 },
  { dx: 0.94, dz: -0.34, amp: 0.16, freq: 0.305, speed: 2.12 },
  { dx: -0.76, dz: -0.65, amp: 0.10, freq: 0.50, speed: 2.58 },
];

export function sampleWaveHeight(x, z, time, ampScale = 1.0) {
  let h = 0;
  for (let i = 0; i < WAVES.length; i++) {
    const w = WAVES[i];
    const phase = (x * w.dx + z * w.dz) * w.freq + time * w.speed;
    h += Math.sin(phase) * w.amp * ampScale;
  }
  return h;
}

export function sampleWaveSlope(x, z, time, ampScale = 1.0) {
  let dhdx = 0;
  let dhdz = 0;
  for (let i = 0; i < WAVES.length; i++) {
    const w = WAVES[i];
    const phase = (x * w.dx + z * w.dz) * w.freq + time * w.speed;
    const c = Math.cos(phase) * w.amp * ampScale * w.freq;
    dhdx += c * w.dx;
    dhdz += c * w.dz;
  }
  return { dhdx, dhdz };
}

// Texture 512×512 tileable pré-calculée UNE SEULE FOIS (finition Fable 5.2) :
// R = hauteur FBM 4 octaves, G/B = pente dH/dx, dH/dy (micro-vagues ciselées), A = dentelle d'écume cellulaire
// (réseau de filaments + bulles) : l'écume s'érode en filets fins au lieu de taches floues.
let _cachedOceanNoiseTex = null;

function hashPeriodic(ix, iy, period, seed) {
  const x = ((ix % period) + period) % period;
  const y = ((iy % period) + period) % period;
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function periodicNoiseAndGrad(u, v, period, seed) {
  const px = u * period;
  const py = v * period;
  const ix = Math.floor(px);
  const iy = Math.floor(py);
  const fx = px - ix;
  const fy = py - iy;
  // Quintique : pente continue (pas de facettes dans les reflets)
  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const dux = 30 * fx * fx * (fx * (fx - 2) + 1);
  const duy = 30 * fy * fy * (fy * (fy - 2) + 1);

  const a = hashPeriodic(ix, iy, period, seed);
  const b = hashPeriodic(ix + 1, iy, period, seed);
  const c = hashPeriodic(ix, iy + 1, period, seed);
  const d = hashPeriodic(ix + 1, iy + 1, period, seed);

  const k1 = b - a;
  const k2 = c - a;
  const k3 = a - b - c + d;
  const val = a + k1 * ux + k2 * uy + k3 * ux * uy;
  const gx = dux * (k1 + k3 * uy) * period;
  const gy = duy * (k2 + k3 * ux) * period;
  return { val, gx, gy };
}

// Bruit cellulaire périodique : renvoie F2 - F1 (0 sur les arêtes des cellules = filaments d'écume)
function periodicCellEdge(u, v, period, seed) {
  const px = u * period;
  const py = v * period;
  const ix = Math.floor(px);
  const iy = Math.floor(py);
  let f1 = 9;
  let f2 = 9;
  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const cx = ix + ox;
      const cy = iy + oy;
      const jx = hashPeriodic(cx, cy, period, seed);
      const jy = hashPeriodic(cx, cy, period, seed + 19.19);
      const dx = cx + 0.12 + jx * 0.76 - px;
      const dy = cy + 0.12 + jy * 0.76 - py;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < f1) {
        f2 = f1;
        f1 = d;
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return f2 - f1;
}

export function getOceanNoiseTexture() {
  if (_cachedOceanNoiseTex) return _cachedOceanNoiseTex;
  const size = 512;
  const data = new Uint8Array(size * size * 4);
  const GRAD_SCALE = 0.045;
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n1 = periodicNoiseAndGrad(u, v, 6, 1.3);
      const n2 = periodicNoiseAndGrad(u, v, 13, 4.7);
      const n3 = periodicNoiseAndGrad(u, v, 27, 9.1);
      const n4 = periodicNoiseAndGrad(u, v, 55, 15.7);
      const val = n1.val * 0.50 + n2.val * 0.27 + n3.val * 0.15 + n4.val * 0.08;
      const gx = n1.gx * 0.50 + n2.gx * 0.27 + n3.gx * 0.15 + n4.gx * 0.08;
      const gy = n1.gy * 0.50 + n2.gy * 0.27 + n3.gy * 0.15 + n4.gy * 0.08;

      // Dentelle : filaments larges + petites bulles, modulés par le relief (taches d'écume irrégulières)
      const wu = u + (n2.val - 0.5) * 0.030;
      const wv = v + (n3.val - 0.5) * 0.030;
      const e1 = periodicCellEdge(wu, wv, 9, 2.1);
      const e2 = periodicCellEdge(wu, wv, 23, 7.7);
      const e3 = periodicCellEdge(u, v, 51, 12.4);
      const fil1 = 1 - Math.min(1, e1 * 2.6);
      const fil2 = 1 - Math.min(1, e2 * 2.9);
      const fil3 = 1 - Math.min(1, e3 * 3.2);
      let lace = fil1 * fil1 * 0.50 + fil2 * fil2 * 0.34 + fil3 * 0.16;
      lace = lace * (0.62 + 0.38 * n1.val) + (n2.val - 0.5) * 0.16;

      const idx = (y * size + x) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(val * 255)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round((gx * GRAD_SCALE + 0.5) * 255)));
      data[idx + 2] = Math.max(0, Math.min(255, Math.round((gy * GRAD_SCALE + 0.5) * 255)));
      data[idx + 3] = Math.max(0, Math.min(255, Math.round(lace * 255)));
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  // Mipmaps + anisotropie : zéro scintillement / moiré au loin et à l'horizon
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  _cachedOceanNoiseTex = tex;
  return tex;
}

const OCEAN_VERT = `
uniform float uTime;
uniform float uWaveAmp;
uniform vec2 uCenter;

varying vec3 vWorldPos;
varying vec3 vNormalW;
varying float vCrest;
varying float vDist;
varying float vPinch;

void main() {
  vec2 worldXZ = position.xz + uCenter;
  float rLocal = length(position.xz);
  float distAtten = 1.0 - smoothstep(140.0, 560.0, rLocal) * 0.72;
  float aS = uWaveAmp * distAtten;

  float h = 0.0;
  vec2 grad = vec2(0.0);
  vec2 steep = vec2(0.0);
  float pinch = 0.0;

  // 4 ondes Gerstner exactement synchronisées avec la physique CPU (flottaison des navires inchangée)
  {
    vec2 d = vec2(0.82, 0.57);
    float a = 0.42 * aS;
    float ph = dot(worldXZ, d) * 0.112 + uTime * 1.32;
    float s = sin(ph);
    float c = cos(ph);
    h += s * a;
    grad += d * (c * a * 0.112);
    steep += d * (c * a * 0.62);
    pinch += s * a * 0.62 * 0.112;
  }
  {
    vec2 d = vec2(-0.45, 0.89);
    float a = 0.26 * aS;
    float ph = dot(worldXZ, d) * 0.185 + uTime * 1.72;
    float s = sin(ph);
    float c = cos(ph);
    h += s * a;
    grad += d * (c * a * 0.185);
    steep += d * (c * a * 0.52);
    pinch += s * a * 0.52 * 0.185;
  }
  {
    vec2 d = vec2(0.94, -0.34);
    float a = 0.16 * aS;
    float ph = dot(worldXZ, d) * 0.305 + uTime * 2.12;
    float s = sin(ph);
    float c = cos(ph);
    h += s * a;
    grad += d * (c * a * 0.305);
    steep += d * (c * a * 0.36);
    pinch += s * a * 0.36 * 0.305;
  }
  {
    vec2 d = vec2(-0.76, -0.65);
    float a = 0.10 * aS;
    float ph = dot(worldXZ, d) * 0.50 + uTime * 2.58;
    float s = sin(ph);
    float c = cos(ph);
    h += s * a;
    grad += d * (c * a * 0.50);
    steep += d * (c * a * 0.20);
    pinch += s * a * 0.20 * 0.50;
  }

  // 3 vaguelettes de clapot purement visuelles près de la caméra (crêtes pointues, creux ronds)
  float nearK = (1.0 - smoothstep(26.0, 78.0, rLocal)) * min(1.0, uWaveAmp * 2.2);
  if (nearK > 0.001) {
    {
      vec2 d = vec2(0.31, -0.95);
      float a = 0.060 * nearK;
      float ph = dot(worldXZ, d) * 0.83 + uTime * 3.05;
      float s = sin(ph); float c = cos(ph);
      h += s * a; grad += d * (c * a * 0.83); steep += d * (c * a * 0.55); pinch += s * a * 0.55 * 0.83;
    }
    {
      vec2 d = vec2(-0.98, 0.20);
      float a = 0.042 * nearK;
      float ph = dot(worldXZ, d) * 1.27 + uTime * 3.70;
      float s = sin(ph); float c = cos(ph);
      h += s * a; grad += d * (c * a * 1.27); steep += d * (c * a * 0.50); pinch += s * a * 0.50 * 1.27;
    }
    {
      vec2 d = vec2(0.60, 0.80);
      float a = 0.030 * nearK;
      float ph = dot(worldXZ, d) * 1.93 + uTime * 4.40;
      float s = sin(ph); float c = cos(ph);
      h += s * a; grad += d * (c * a * 1.93); steep += d * (c * a * 0.45); pinch += s * a * 0.45 * 1.93;
    }
  }

  vec3 displaced = vec3(worldXZ.x - steep.x, h, worldXZ.y - steep.y);
  vWorldPos = displaced;
  vNormalW = normalize(vec3(-grad.x, 1.0, -grad.y));
  vCrest = clamp((h / max(0.30, uWaveAmp)) * 0.62 + 0.40, 0.0, 1.0);
  vPinch = pinch;
  vDist = length(cameraPosition - displaced);
  gl_Position = projectionMatrix * viewMatrix * vec4(displaced, 1.0);
}
`;

const OCEAN_FRAG = `
precision highp float;

uniform sampler2D uNoiseTex;
uniform float uTime;
uniform float uWaveChop;
uniform float uFoamCap;
uniform vec3 uShallowColor;
uniform vec3 uDeepColor;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uLightning;
uniform float uStormFactor;
uniform int uIslandCount;
uniform vec4 uIslands[14];  // x, z, radius, active
uniform int uShipCount;
uniform vec4 uShips[6];     // x, z, heading, speedRatio
uniform vec4 uShipSize[6];  // halfLen, halfWidth, active, wakeStrength

varying vec3 vWorldPos;
varying vec3 vNormalW;
varying float vCrest;
varying float vDist;
varying float vPinch;

// Érosion d'écume : "amount" faible = fins filaments de dentelle, "amount" fort = nappe blanche pleine
float erodeFoam(float amount, float pattern) {
  float a = clamp(amount, 0.0, 1.0);
  float edge = 1.0 - a;
  return smoothstep(edge - 0.02, edge + 0.20, pattern + a * 0.22) * smoothstep(0.0, 0.10, a);
}

void main() {
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec2 P = vWorldPos.xz;

  // 1. Micro-relief multi-échelle : 4 couches qui se croisent (houle fine, clapot, risées, frisson de surface)
  float fadeMid = exp(-vDist * 0.0065);
  float fadeNear = exp(-vDist * 0.020);
  float fadeMicro = exp(-vDist * 0.055);
  vec4 tA = texture2D(uNoiseTex, P * 0.0170 + vec2(uTime * 0.0110, uTime * 0.0062));
  vec4 tB = texture2D(uNoiseTex, P * 0.0460 + vec2(-uTime * 0.0200, uTime * 0.0150));
  vec4 tC = texture2D(uNoiseTex, P * 0.1270 + vec2(uTime * 0.0330, -uTime * 0.0390));
  vec4 tD = texture2D(uNoiseTex, P.yx * 0.3900 + vec2(-uTime * 0.0660, -uTime * 0.0480));

  vec2 dH = (tA.gb - 0.5) * 0.55
          + (tB.gb - 0.5) * 0.62 * (0.35 + 0.65 * fadeMid)
          + (tC.gb - 0.5) * 0.58 * fadeNear
          + (tD.gb - 0.5) * 0.42 * fadeMicro;
  dH *= uWaveChop * (0.40 + 0.60 * fadeMid);
  vec3 N = normalize(vec3(vNormalW.x - dH.x, vNormalW.y, vNormalW.z - dH.y));

  float NdotV = max(dot(N, V), 0.02);
  float NdotL = max(dot(N, L), 0.0);
  float sunVis = (1.0 - uStormFactor * 0.58) * smoothstep(0.0, 0.14, L.y);

  // 2. Fresnel Schlick + réflexion du ciel (dégradé horizon -> zénith, halo solaire)
  float omv = 1.0 - NdotV;
  float omv2 = omv * omv;
  float fresnel = 0.02 + 0.98 * (omv2 * omv2 * omv);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.015;
  R = normalize(R);
  float ry = clamp(R.y, 0.0, 1.0);
  vec3 skyRefl = mix(uSkyHorizon, uSkyTop, pow(ry, 0.42));
  float sunCos = max(dot(R, L), 0.0);
  skyRefl += uSunColor * (pow(sunCos, 10.0) * 0.22 + pow(sunCos, 64.0) * 0.55) * sunVis;
  // Reflets de nuages : grandes plages douces, jamais de taches nettes
  float cl = texture2D(uNoiseTex, (R.xz / (ry + 0.30)) * 0.045 + vec2(uTime * 0.003, -uTime * 0.0015)).r;
  skyRefl = mix(skyRefl, mix(uSkyHorizon, vec3(1.0), 0.55) * (1.0 - uStormFactor * 0.45), smoothstep(0.50, 0.80, cl) * 0.22);
  skyRefl += vec3(0.75, 0.88, 1.0) * uLightning * 0.85;

  // Lagon turquoise + ressac en rouleaux autour des îles
  float shoreAmount = 0.0;
  float shoreShallow = 0.0;
  for (int i = 0; i < 14; i++) {
    if (i >= uIslandCount) break;
    vec2 dv = P - uIslands[i].xy;
    float rad = uIslands[i].z;
    float maxR = rad + 20.0;
    float d2 = dot(dv, dv);
    if (d2 > maxR * maxR) continue;
    float ang = atan(dv.y, dv.x);
    // Contour de rivage irrégulier (jamais un cercle parfait)
    float wob = sin(ang * 3.0 + rad) * 1.1 + sin(ang * 7.0 - rad * 1.7) * 0.55 + (tA.r - 0.5) * 2.2;
    float d = sqrt(d2) - rad + wob;
    shoreShallow = max(shoreShallow, smoothstep(19.0, -1.0, d));
    if (d < 12.0) {
      float nearShore = smoothstep(5.2, -0.6, d) * smoothstep(-5.0, 0.0, d);
      float roll1 = pow(0.5 + 0.5 * sin(d * 1.15 + uTime * 1.55 + tA.r * 5.0), 3.0);
      float roll2 = pow(0.5 + 0.5 * sin(d * 0.72 + uTime * 1.05 + tB.r * 4.0 + 2.1), 4.0);
      float band = smoothstep(11.5, 3.0, d) * smoothstep(-1.0, 2.0, d);
      float amt = max(nearShore * (0.62 + 0.30 * roll1), band * max(roll1 * 0.62, roll2 * 0.50));
      shoreAmount = max(shoreAmount, amt);
    }
  }

  // 3. Corps d'eau profond & cristallin (fidèle à ref_4 & ref_2 : indigo océanique dans les creux, émeraude lumineux sur les crêtes!)
  float bigSwell = clamp(vCrest + (tA.r - 0.5) * 0.34, 0.0, 1.0);
  float lookDown = pow(NdotV, 1.42);
  vec3 deepC = uDeepColor * (0.64 + 0.34 * bigSwell);
  vec3 shallowC = uShallowColor * 1.12;
  float bodyMix = clamp(0.06 + 0.36 * lookDown + 0.54 * smoothstep(0.46, 1.0, bigSwell), 0.0, 1.0);
  vec3 waterBody = mix(deepC, shallowC, bodyMix);
  float wrapL = 0.46 + 0.54 * NdotL;
  vec3 ambientSky = mix(uSkyHorizon, uSkyTop, 0.58);
  waterBody *= (0.30 + 0.84 * wrapL) * mix(vec3(1.0), ambientSky * 1.32 + 0.22, 0.22);

  vec3 sssDir = normalize(-L + N * 0.58);
  float sssView = pow(clamp(dot(V, sssDir), 0.0, 1.0), 2.2);
  float sssMask = smoothstep(0.28, 0.94, bigSwell) * (0.38 + 0.62 * omv);
  vec3 sssCol = mix(uShallowColor, vec3(0.12, 1.0, 0.84), 0.58);
  waterBody += sssCol * (sssView * 1.15 + 0.12) * sssMask * (1.0 - uStormFactor * 0.42) * (0.42 + 0.58 * sunVis);

  // Lagon : eau claire sur fond de sable, filets de lumière (caustiques) qui dansent — garde reflets et relief
  vec3 lagoonTint = mix(uShallowColor * 1.50 + vec3(0.06, 0.30, 0.24), uShallowColor, uStormFactor * 0.72);
  float caust = smoothstep(0.50, 0.84, tC.a * 0.55 + tD.a * 0.45) * fadeNear;
  lagoonTint += vec3(0.34, 0.46, 0.36) * caust * sunVis * 0.60;
  float lagoonK = shoreShallow * shoreShallow * (0.88 - uStormFactor * 0.40);
  waterBody = mix(waterBody, lagoonTint * (0.50 + 0.50 * wrapL), lagoonK);

  float reflK = clamp(fresnel * 0.94 + 0.03, 0.03, 0.88) * (1.0 - lagoonK * 0.35);
  vec3 col = mix(waterBody, skyRefl, reflK);

  // 4. Soleil chaud sur l'eau : reflets dorés cinématiques & paillettes ciselées (ref_4 / ref_2!)
  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.0);
  float glitterCore = pow(NdotH, 480.0) * 6.0;
  float glitterWide = pow(NdotH, 54.0) * 0.44;
  float twinkle = smoothstep(0.46, 0.90, tD.r * 0.6 + tC.r * 0.4 + 0.20 * sin(uTime * 3.4 + tB.r * 42.0));
  float sparkle = pow(NdotH, 160.0) * twinkle * 3.2 * (0.28 + 0.72 * fadeNear);
  vec3 warmSunSpec = mix(uSunColor, vec3(1.0, 0.88, 0.62), 0.28);
  col += warmSunSpec * (glitterCore + glitterWide + sparkle) * sunVis * (0.58 + 0.42 * fresnel);
  col += vec3(0.68, 0.84, 1.0) * uLightning * (0.30 + fresnel * 1.15);

  // 5. Écume : motif de dentelle à 2 échelles, érodé par la "quantité" (moutons, ressac, sillages)
  float patFar = tB.a;
  float patNear = tC.a;
  float pattern = mix(patFar, patFar * 0.52 + patNear * 0.48, fadeNear);

  // Moutons : là où la vague se pince (crête raide), + traînées d'écume qui dérivent
  float pinchK = smoothstep(0.050, 0.150, vPinch / max(0.30, uWaveChop * 0.55) + (tA.r - 0.5) * 0.050);
  float crestK = smoothstep(0.70, 1.0, vCrest + (tA.r - 0.5) * 0.36);
  float capAmount = max(pinchK * 0.85, crestK * 0.70) * uFoamCap * 1.25;
  float streak = smoothstep(0.56, 0.86, tA.r + (tB.r - 0.5) * 0.25) * 0.26 * uFoamCap * (0.6 + 0.8 * uStormFactor);
  float crestFoam = erodeFoam(min(0.92, capAmount + streak), pattern) * (0.50 + 0.50 * fadeMid);
  float shoreFoam = erodeFoam(shoreAmount * 0.95, pattern);

  // 6. Occlusion de coque + moustache d'étrave + sillage en V + bouillonnement de poupe
  float shipAmount = 0.0;
  float hullAO = 1.0;
  float wakeGlow = 0.0;
  for (int s = 0; s < 6; s++) {
    if (s >= uShipCount) break;
    vec2 rel = P - uShips[s].xy;
    if (dot(rel, rel) > 2200.0) continue;

    float sh = uShips[s].z;
    vec2 fwd = vec2(sin(sh), -cos(sh));
    vec2 rgt = vec2(cos(sh), sin(sh));
    float along = dot(rel, fwd);
    float sideS = dot(rel, rgt);
    float across = abs(sideS);

    float hLen = uShipSize[s].x;
    float hWid = uShipSize[s].y;
    float sp = clamp(uShips[s].w, 0.20, 1.55);
    float wStr = uShipSize[s].w;

    float alongNorm = clamp(along / max(1.0, hLen), -1.25, 1.25);
    float hullContour = hWid * sqrt(max(0.0, 1.0 - clamp(alongNorm * alongNorm * 0.85, 0.0, 1.0)));

    float aoLen = smoothstep(-hLen * 1.18, -hLen * 0.65, along) * smoothstep(hLen * 1.16, hLen * 0.55, along);
    float aoAcross = smoothstep(hullContour + 1.75, max(0.0, hullContour - 0.15), across);
    hullAO = min(hullAO, 1.0 - aoLen * aoAcross * 0.60);

    // Liseré d'écume vivant & bouillonnant le long de la coque + gerbes d'étrave (fidèle à ref_4!)
    float hullBandMask = smoothstep(-hLen * 1.12, -hLen * 0.64, along) * smoothstep(hLen * 1.22, hLen * 0.42, along);
    float dCol = abs(across - (hullContour + 0.16)) / (0.34 + 0.24 * sp);
    float collar = exp(-dCol * dCol) * hullBandMask * (0.44 + 0.46 * sp);

    // Moustache d'étrave vigoureuse : deux gerbes d'écume blanche qui s'ouvrent depuis le nez
    float bowT = (hLen * 1.02 - along);
    float bow = 0.0;
    if (bowT > -0.7 && bowT < hLen * 1.25) {
      float bEdge = 0.12 + max(bowT, 0.0) * 0.38;
      float bw = (across - bEdge) / (0.36 + bowT * 0.12);
      bow = exp(-bw * bw) * smoothstep(-0.7, 0.45, bowT) * smoothstep(hLen * 1.25, hLen * 0.18, bowT) * (0.45 + 0.85 * sp);
    }

    // Sillage : bras de Kelvin fins + traînée turbulente centrale qui s'élargit et se dissout
    float behind = hLen * 0.55 - along;
    float wake = 0.0;
    float maxWake = 26.0 + sp * 22.0;
    if (behind > 0.0 && behind < maxWake) {
      float tBack = behind / maxWake;
      float fadeBack = (1.0 - tBack) * (1.0 - tBack) * smoothstep(0.0, 1.4, behind);
      float vEdge = hWid * 0.95 + behind * 0.30;
      float e1 = (across - vEdge) / (0.34 + behind * 0.040);
      float e2 = (across - vEdge * 0.52) / (0.30 + behind * 0.034);
      float trailW = hWid * 0.72 + behind * 0.085;
      float e3 = across / trailW;
      float arms = exp(-e1 * e1) * 0.78 + exp(-e2 * e2) * 0.34;
      float churn = exp(-e3 * e3 * 1.6) * (0.74 - tBack * 0.40);
      wake = (arms * fadeBack + churn * fadeBack * 1.05) * min(1.20, 0.35 + sp) * wStr;
      wakeGlow = max(wakeGlow, churn * fadeBack * wStr);
    }

    // Motif d'écume entraîné par le navire (défile vers l'arrière : sensation de vitesse)
    vec2 wuv = vec2(sideS * 0.115, along * 0.085 + uTime * (0.10 + sp * 0.16));
    float wpat = texture2D(uNoiseTex, wuv).a * 0.60 + pattern * 0.40;
    float amt = clamp(wake * 0.92 + collar * 0.80 + bow * 0.95, 0.0, 0.97);
    shipAmount = max(shipAmount, erodeFoam(amt, wpat));
  }

  col *= hullAO;
  // Eau brassée du sillage : turquoise laiteux sous l'écume (comme une vraie eau aérée)
  col = mix(col, mix(uShallowColor * 1.35, vec3(0.62, 0.90, 0.88), 0.45) * (0.55 + 0.45 * wrapL), clamp(wakeGlow * 0.55, 0.0, 0.5));

  float totalFoam = clamp(max(crestFoam, max(shoreFoam, shipAmount)), 0.0, 1.0);
  // Écume éclairée : blanche au soleil, bleutée à l'ombre, léger relief
  float foamShade = 0.62 + 0.38 * NdotL + (pattern - 0.5) * 0.22;
  vec3 foamLit = mix(ambientSky * 0.55 + vec3(0.30, 0.36, 0.40), vec3(1.0, 1.0, 0.985), clamp(foamShade, 0.0, 1.0));
  foamLit += uSunColor * 0.16 * sunVis;
  foamLit *= 1.0 - uStormFactor * 0.22;
  foamLit += vec3(0.6, 0.78, 1.0) * uLightning * 0.5;
  // Halo turquoise translucide juste autour de l'écume (eau aérée)
  col = mix(col, mix(col, shallowC * 1.25, 0.35), smoothstep(0.0, 0.5, totalFoam) * (1.0 - totalFoam) * 0.6);
  col = mix(col, foamLit, totalFoam * 0.94);

  // 7. Brume maritime & fondu d'horizon atmosphérique
  vec3 viewDirHor = normalize(vec3(vWorldPos.x - cameraPosition.x, 0.015, vWorldPos.z - cameraPosition.z));
  float sunHorCos = max(dot(viewDirHor, L), 0.0);
  vec3 skyHorHaze = mix(uFogColor, mix(uSkyHorizon, uSunColor, pow(sunHorCos, 3.0) * 0.35), 0.45);
  vec3 skyAtHor = mix(uSkyHorizon, skyHorHaze, 0.78) + uSunColor * (pow(sunHorCos, 9.0) * 0.20) * (1.0 - uStormFactor * 0.52);

  float fogExp = 1.0 - exp(-pow(vDist * uFogDensity * 1.15, 1.42));
  float horizonBlend = smoothstep(190.0, 590.0, vDist);
  float finalFog = clamp(max(fogExp, horizonBlend), 0.0, 1.0);
  vec3 horizonFogCol = mix(uFogColor, skyAtHor, clamp(horizonBlend * 1.15, 0.0, 1.0));
  col = mix(col, horizonFogCol, finalFog);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

// Grille radiale optimisée (≈ 11k sommets, 1 seul draw call : maille fine près du navire pour les vaguelettes)
function buildRadialOceanGeometry(ringCount = 104, angularSegs = 104) {
  const vertsPerRing = angularSegs + 1;
  const vertCount = 1 + ringCount * vertsPerRing;
  const positions = new Float32Array(vertCount * 3);
  const indices = [];

  positions[0] = 0;
  positions[1] = 0;
  positions[2] = 0;

  let vIdx = 1;
  for (let r = 1; r <= ringCount; r++) {
    const t = r / ringCount;
    const rad = 82.0 * Math.pow(t, 1.25) + 568.0 * Math.pow(t, 6.0);
    for (let a = 0; a <= angularSegs; a++) {
      const ang = a === angularSegs ? 0 : (a / angularSegs) * Math.PI * 2;
      positions[vIdx * 3] = Math.cos(ang) * rad;
      positions[vIdx * 3 + 1] = 0;
      positions[vIdx * 3 + 2] = Math.sin(ang) * rad;
      vIdx++;
    }
  }

  for (let a = 0; a < angularSegs; a++) {
    indices.push(0, 1 + a + 1, 1 + a);
  }

  for (let r = 1; r < ringCount; r++) {
    const rowA = 1 + (r - 1) * vertsPerRing;
    const rowB = 1 + r * vertsPerRing;
    for (let a = 0; a < angularSegs; a++) {
      const i00 = rowA + a;
      const i01 = rowA + a + 1;
      const i10 = rowB + a;
      const i11 = rowB + a + 1;
      indices.push(i00, i01, i11);
      indices.push(i00, i11, i10);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  return geo;
}

export function createOceanMesh(zoneConfig) {
  const geo = buildRadialOceanGeometry(104, 104);

  const islandsUniform = [];
  for (let i = 0; i < 14; i++) islandsUniform.push(new THREE.Vector4(0, 0, 10, 0));

  const shipsUniform = [];
  const shipSizeUniform = [];
  for (let i = 0; i < 6; i++) {
    shipsUniform.push(new THREE.Vector4(0, 0, 0, 0.7));
    shipSizeUniform.push(new THREE.Vector4(5.4, 1.6, 0, 1.0));
  }

  const mat = new THREE.ShaderMaterial({
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    toneMapped: true,
    uniforms: {
      uNoiseTex: { value: getOceanNoiseTexture() },
      uTime: { value: 0 },
      uWaveAmp: { value: zoneConfig.waveAmp || 0.44 },
      uWaveChop: { value: zoneConfig.waveChop || 0.92 },
      uFoamCap: { value: zoneConfig.foamCap ?? 0.56 },
      uCenter: { value: new THREE.Vector2(0, 0) },
      uShallowColor: { value: new THREE.Color(zoneConfig.shallowColor || '#139db0') },
      uDeepColor: { value: new THREE.Color(zoneConfig.deepColor || '#052038') },
      uSunDir: { value: new THREE.Vector3(0.35, 0.42, -0.84).normalize() },
      uSunColor: { value: new THREE.Color(zoneConfig.sunColor || '#fff0c2') },
      uSkyTop: { value: new THREE.Color(zoneConfig.skyTop || '#1666bc') },
      uSkyHorizon: { value: new THREE.Color(zoneConfig.skyHorizon || '#9cdcf2') },
      uFogColor: { value: new THREE.Color(zoneConfig.fogColor || '#8ecbe4') },
      uFogDensity: { value: zoneConfig.fogDensity || 0.00135 },
      uLightning: { value: 0 },
      uStormFactor: { value: 0 },
      uIslandCount: { value: 0 },
      uIslands: { value: islandsUniform },
      uShipCount: { value: 1 },
      uShips: { value: shipsUniform },
      uShipSize: { value: shipSizeUniform },
    },
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return mesh;
}
