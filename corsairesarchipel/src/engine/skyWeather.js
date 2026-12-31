// Les Corsaires de l'Archipel — Dôme de Ciel WebGL2 V6 Haute Performance (60 FPS 1080p+)
// Nuages Cumulonimbus via Texture FBM 5 Octaves Pré-calculée + Silver Lining + Rayons Crépusculaires + Pluie Shader + Mouettes

import * as THREE from '../vendor/three.module.js';

let _cachedSkyCloudTex = null;

function hashPer(ix, iy, p, seed) {
  const x = ((ix % p) + p) % p;
  const y = ((iy % p) + p) % p;
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 53.3) * 43758.5453123;
  return n - Math.floor(n);
}

function pNoise(u, v, period, seed) {
  const px = u * period;
  const py = v * period;
  const ix = Math.floor(px);
  const iy = Math.floor(py);
  const fx = px - ix;
  const fy = py - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hashPer(ix, iy, period, seed);
  const b = hashPer(ix + 1, iy, period, seed);
  const c = hashPer(ix, iy + 1, period, seed);
  const d = hashPer(ix + 1, iy + 1, period, seed);
  return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
}

function getSkyCloudTexture() {
  if (_cachedSkyCloudTex) return _cachedSkyCloudTex;
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      // R: FBM 5 octaves cumulus
      const f5 =
        0.48 * pNoise(u, v, 4, 1.1) +
        0.25 * pNoise(u, v, 8, 2.3) +
        0.14 * pNoise(u, v, 16, 4.7) +
        0.08 * pNoise(u, v, 32, 8.9) +
        0.05 * pNoise(u, v, 64, 13.5);
      // G: warp X 3 octaves
      const wx =
        0.55 * pNoise(u, v, 4, 17.2) +
        0.30 * pNoise(u, v, 8, 23.4) +
        0.15 * pNoise(u, v, 16, 31.8);
      // B: warp Y / rayons 3 octaves
      const wy =
        0.55 * pNoise(u, v, 4, 41.6) +
        0.30 * pNoise(u, v, 8, 49.1) +
        0.15 * pNoise(u, v, 16, 57.3);
      // A: détail nuageux rapide
      const lightC =
        0.58 * pNoise(u, v, 6, 63.7) +
        0.28 * pNoise(u, v, 12, 71.2) +
        0.14 * pNoise(u, v, 24, 83.5);

      const idx = (y * size + x) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(f5 * 255)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(wx * 255)));
      data[idx + 2] = Math.max(0, Math.min(255, Math.round(wy * 255)));
      data[idx + 3] = Math.max(0, Math.min(255, Math.round(lightC * 255)));
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  _cachedSkyCloudTex = tex;
  return tex;
}

export const SKY_VERT = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const SKY_FRAG = `
precision highp float;

uniform sampler2D uCloudTex;
uniform float uTime;
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uCloudCover;
uniform float uLightning;
uniform float uStormFactor;

varying vec3 vDir;

float sampleCloudField(vec3 dir, float time, float cover) {
  float ySafe = max(dir.y, 0.025);
  vec2 uv = (dir.xz / (ySafe + 0.17)) * 0.13;
  vec2 drift = vec2(time * 0.0042, time * 0.0021);
  vec2 warp = texture2D(uCloudTex, uv * 0.72 + drift * 0.8).gb;
  float base = texture2D(uCloudTex, uv + drift + (warp - 0.5) * 0.085).r;
  float thresh = mix(0.49, 0.27, cover);
  return smoothstep(thresh, thresh + 0.28, base - 0.02);
}

float sampleCloudLight(vec3 dir, float time, float cover) {
  float ySafe = max(dir.y, 0.025);
  vec2 uv = (dir.xz / (ySafe + 0.17)) * 0.13;
  vec2 drift = vec2(time * 0.0042, time * 0.0021);
  float base = texture2D(uCloudTex, uv + drift).r;
  float thresh = mix(0.49, 0.27, cover);
  return smoothstep(thresh, thresh + 0.28, base - 0.02);
}

void main() {
  vec3 dir = normalize(vDir);
  float h = clamp(dir.y, 0.0, 1.0);

  vec3 sky = mix(uSkyHorizon, uSkyTop, pow(h, 0.50));
  vec3 sunD = normalize(uSunDir);
  float sunCos = max(dot(dir, sunD), 0.0);

  float sunDisc = smoothstep(0.9986, 0.9995, sunCos);
  float mieGlow = pow(sunCos, 9.0) * 0.34 + pow(sunCos, 72.0) * 0.68 + pow(sunCos, 240.0) * 1.05;
  sky += uSunColor * mieGlow * (1.0 - uStormFactor * 0.52);

  float cloudMask = 0.0;
  if (dir.y > 0.004) {
    float horizonFade = smoothstep(0.004, 0.12, dir.y);
    float cDens = sampleCloudField(dir, uTime, uCloudCover);
    cloudMask = cDens * horizonFade;

    vec3 sunStepDir = normalize(dir + sunD * 0.068);
    float cTowardSun = sampleCloudLight(sunStepDir, uTime, uCloudCover);
    float litEdge = clamp((cDens - cTowardSun) * 2.4 + 0.36, 0.0, 1.0);
    float silverLining = smoothstep(0.06, 0.44, cDens) * (1.0 - smoothstep(0.44, 0.86, cDens))
      * (0.36 + pow(sunCos, 2.8) * 1.48) * (1.0 - uStormFactor * 0.52);

    vec3 cloudDark = mix(uSkyTop * 0.36 + vec3(0.06, 0.10, 0.18), vec3(0.08, 0.12, 0.20), uStormFactor * 0.85);
    vec3 cloudBright = mix(vec3(0.99, 0.98, 0.95), uSunColor * 1.24, 0.40 + pow(sunCos, 2.0) * 0.56);
    vec3 cloudCol = mix(cloudDark, cloudBright, clamp(litEdge * (1.0 - uStormFactor * 0.34), 0.0, 1.0));
    cloudCol += uSunColor * silverLining * 1.02;
    cloudCol += vec3(0.76, 0.88, 1.0) * uLightning * 1.25;

    sky = mix(sky, uSunColor * 1.68, sunDisc * (1.0 - cloudMask * 0.82) * (1.0 - uStormFactor * 0.75));

    // Rayons crépusculaires rapides (3 lookups texture au lieu de 21 octaves FBM!)
    float sunShaft = 0.0;
    float shaftZone = pow(sunCos, 3.0) * smoothstep(0.008, 0.13, dir.y) * (1.0 - uStormFactor * 0.58);
    if (shaftZone > 0.015) {
      float acc =
        (1.0 - sampleCloudLight(normalize(mix(dir, sunD, 0.28)), uTime, uCloudCover) * 0.88) +
        (1.0 - sampleCloudLight(normalize(mix(dir, sunD, 0.56)), uTime, uCloudCover) * 0.88) +
        (1.0 - sampleCloudLight(normalize(mix(dir, sunD, 0.82)), uTime, uCloudCover) * 0.88);
      acc *= 0.3333;
      vec3 crossAxis = normalize(cross(sunD, vec3(0.0, 1.0, 0.0)));
      vec3 upAxis = cross(crossAxis, sunD);
      vec2 spDir = normalize(vec2(dot(dir, crossAxis), dot(dir, upAxis)) + vec2(1e-4, 0.0));
      float angNoise = texture2D(uCloudTex, spDir * 0.55 + vec2(uTime * 0.005, -uTime * 0.004)).a;
      float rayBands = smoothstep(0.28, 0.76, angNoise);
      sunShaft = acc * shaftZone * (0.48 + 0.95 * rayBands);
    }

    sky = mix(sky, cloudCol, cloudMask * mix(0.88, 0.96, uStormFactor));
    sky += uSunColor * sunShaft * 0.80;
  }

  float aerialHaze = exp(-pow(h * 7.2, 1.8));
  vec3 hazeCol = mix(uFogColor, mix(uSkyHorizon, uSunColor, pow(sunCos, 3.0) * 0.35), 0.45);
  sky = mix(sky, hazeCol, clamp(aerialHaze * 0.78, 0.0, 0.92));

  if (dir.y < 0.0) {
    sky = mix(hazeCol, uFogColor * 0.45, clamp(-dir.y * 3.2, 0.0, 1.0));
  }

  sky += vec3(0.65, 0.80, 1.0) * uLightning * 0.55;
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

// Pluie en shader à opacité dégradée tête/queue
const RAIN_VERT = `
attribute float aAlpha;
varying float vAlpha;
varying float vDist;
void main() {
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const RAIN_FRAG = `
uniform float uRainOpacity;
uniform float uLightning;
uniform vec3 uRainColor;
varying float vAlpha;
varying float vDist;
void main() {
  float distFade = smoothstep(56.0, 9.0, vDist) * smoothstep(2.4, 7.5, vDist);
  float streakGrad = pow(vAlpha, 2.0) * smoothstep(1.0, 0.82, vAlpha);
  float alpha = streakGrad * uRainOpacity * distFade;
  if (alpha < 0.004) discard;
  vec3 col = uRainColor + vec3(0.30, 0.44, 0.62) * uLightning;
  gl_FragColor = vec4(col, alpha);
}
`;

export function computeSunDirection(zoneConfig) {
  const elevRad = THREE.MathUtils.degToRad(zoneConfig.sunElevation ?? 24);
  const azimRad = THREE.MathUtils.degToRad(zoneConfig.sunAzimuth ?? 158);
  return new THREE.Vector3(
    Math.cos(elevRad) * Math.sin(azimRad),
    Math.sin(elevRad),
    Math.cos(elevRad) * Math.cos(azimRad)
  ).normalize();
}

export function createSkyMaterial(zoneConfig, sunDir) {
  return new THREE.ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    toneMapped: true,
    uniforms: {
      uCloudTex: { value: getSkyCloudTexture() },
      uTime: { value: 0 },
      uSkyTop: { value: new THREE.Color(zoneConfig.skyTop || '#1666bc') },
      uSkyHorizon: { value: new THREE.Color(zoneConfig.skyHorizon || '#9cdcf2') },
      uFogColor: { value: new THREE.Color(zoneConfig.fogColor || '#8ecbe4') },
      uSunDir: { value: sunDir.clone() },
      uSunColor: { value: new THREE.Color(zoneConfig.sunColor || '#fff0c2') },
      uCloudCover: { value: zoneConfig.weatherMode === 'storm' ? 0.88 : zoneConfig.weatherMode === 'fog_rain' ? 0.74 : 0.40 },
      uLightning: { value: 0 },
      uStormFactor: { value: zoneConfig.weatherMode === 'storm' ? 0.55 : 0 },
    },
  });
}

export function createSkyAndWeatherSystem(scene, zoneConfig, seagullTemplate = null) {
  const skyGeo = new THREE.SphereGeometry(680, 32, 18);
  const sunDir = computeSunDirection(zoneConfig);
  const skyMat = createSkyMaterial(zoneConfig, sunDir);
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.frustumCulled = false;
  scene.add(skyMesh);

  // Pluie 3D en shader à opacité dégradée tête/queue (520 gouttes obliques)
  const rainCount = 520;
  const rainPos = new Float32Array(rainCount * 6);
  const rainAlpha = new Float32Array(rainCount * 2);
  const rainSeeds = new Float32Array(rainCount * 4);
  for (let i = 0; i < rainCount; i++) {
    const x = (Math.random() - 0.5) * 92;
    const y = Math.random() * 44;
    const z = (Math.random() - 0.5) * 92;
    const sp = 0.82 + Math.random() * 0.42;
    rainSeeds[i * 4] = x;
    rainSeeds[i * 4 + 1] = y;
    rainSeeds[i * 4 + 2] = z;
    rainSeeds[i * 4 + 3] = sp;

    rainPos[i * 6] = x;
    rainPos[i * 6 + 1] = y;
    rainPos[i * 6 + 2] = z;
    rainPos[i * 6 + 3] = x - 0.42;
    rainPos[i * 6 + 4] = y - 1.85;
    rainPos[i * 6 + 5] = z;

    rainAlpha[i * 2] = 0.0;
    rainAlpha[i * 2 + 1] = 1.0;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  rainGeo.setAttribute('aAlpha', new THREE.BufferAttribute(rainAlpha, 1));
  const rainMat = new THREE.ShaderMaterial({
    vertexShader: RAIN_VERT,
    fragmentShader: RAIN_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uRainOpacity: { value: 0 },
      uLightning: { value: 0 },
      uRainColor: { value: new THREE.Color('#d8ecff') },
    },
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  scene.add(rainLines);

  // Oiseaux marins 3D : 3 petits groupes organiques dérivant au vent
  const gulls = [];
  if (seagullTemplate) {
    const flockSpecs = [
      { cx: -28, cz: -46, alt: 16.5, rx: 32, rz: 22, freq: 0.14, phase: 0.2 },
      { cx: 34, cz: -64, alt: 21.0, rx: 40, rz: 26, freq: 0.11, phase: 2.3 },
      { cx: 4, cz: -92, alt: 14.0, rx: 28, rz: 34, freq: 0.17, phase: 4.1 },
    ];
    for (let i = 0; i < 10; i++) {
      const g = seagullTemplate.clone(true);
      g.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = false;
          o.receiveShadow = false;
        }
      });
      const scale = 1.08 + (i % 3) * 0.20;
      g.scale.setScalar(scale);
      scene.add(g);
      const flock = flockSpecs[i % flockSpecs.length];
      const memberIdx = Math.floor(i / flockSpecs.length);
      gulls.push({
        mesh: g,
        wingL: g.getObjectByName('WingLeft'),
        wingR: g.getObjectByName('WingRight'),
        flock,
        memberIdx,
        offX: (memberIdx - 1.2) * 5.2 + Math.sin(i * 2.7) * 3.1,
        offZ: (memberIdx % 2 === 0 ? -1 : 1) * 4.4 + Math.cos(i * 1.9) * 2.8,
        offAlt: (memberIdx - 1) * 2.1 + (i % 3) * 0.9,
        phase: flock.phase + memberIdx * 0.24 + (i % 2) * 0.12,
        speedScale: 0.92 + (i % 4) * 0.06,
        flapPhase: i * 1.73,
        cycleLen: 4.3 + (i % 5) * 0.68,
        flapLen: 1.55 + (i % 4) * 0.36,
        cycleOffset: i * 1.19,
        prevX: flock.cx,
        prevZ: flock.cz,
        keepInStorm: i < 4,
      });
    }
  }

  let lightningTimer = 5.5 + Math.random() * 7;
  let lightningFlash = 0;

  function update(dt, elapsed, focusX, focusZ, weatherState, onThunder = null) {
    skyMesh.position.set(focusX, 0, focusZ);
    skyMat.uniforms.uTime.value = elapsed;

    const storm = THREE.MathUtils.clamp(weatherState.storm || 0, 0, 1);
    const rain = THREE.MathUtils.clamp(weatherState.rain || 0, 0, 1);
    const cloud = THREE.MathUtils.clamp(weatherState.cloud || 0.44, 0, 1);
    const wDirX = weatherState.windDirX ?? 0.55;
    const wDirZ = weatherState.windDirZ ?? -0.83;
    const wStr = weatherState.windStrength ?? 1.0;

    skyMat.uniforms.uCloudCover.value = cloud;
    skyMat.uniforms.uStormFactor.value = storm;

    if (storm > 0.32) {
      lightningTimer -= dt * (0.75 + storm * 0.85);
      if (lightningTimer <= 0) {
        lightningFlash = 1.0;
        lightningTimer = 4.2 + Math.random() * 7.2;
        if (onThunder) onThunder();
      }
    }
    lightningFlash = Math.max(0, lightningFlash - dt * 3.8);
    skyMat.uniforms.uLightning.value = lightningFlash;

    rainMat.uniforms.uRainOpacity.value = rain * (0.34 + storm * 0.14);
    rainMat.uniforms.uLightning.value = lightningFlash;
    if (rain > 0.02) {
      rainLines.visible = true;
      rainLines.position.set(focusX, 0, focusZ);
      const posAttr = rainGeo.getAttribute('position');
      const arr = posAttr.array;
      const windSpeed = (8.5 + storm * 9.5) * wStr;
      const vx = wDirX * windSpeed;
      const vz = wDirZ * windSpeed;
      const halfSpan = 46;
      const fullSpan = halfSpan * 2;
      for (let i = 0; i < rainCount; i++) {
        const sp = rainSeeds[i * 4 + 3];
        let x = rainSeeds[i * 4] + vx * dt * sp;
        let y = rainSeeds[i * 4 + 1] - (38 * sp) * dt;
        let z = rainSeeds[i * 4 + 2] + vz * dt * sp;

        if (x > halfSpan) x -= fullSpan;
        else if (x < -halfSpan) x += fullSpan;
        if (z > halfSpan) z -= fullSpan;
        else if (z < -halfSpan) z += fullSpan;
        if (y < 0) {
          y = 38 + Math.random() * 6;
          x = (Math.random() - 0.5) * fullSpan;
          z = (Math.random() - 0.5) * fullSpan;
        }
        rainSeeds[i * 4] = x;
        rainSeeds[i * 4 + 1] = y;
        rainSeeds[i * 4 + 2] = z;

        const base = i * 6;
        const streakScale = 0.024 + storm * 0.010;
        const dropLen = 0.92 + storm * 0.42;
        arr[base] = x;
        arr[base + 1] = y;
        arr[base + 2] = z;
        arr[base + 3] = x + vx * streakScale;
        arr[base + 4] = y - dropLen;
        arr[base + 5] = z + vz * streakScale;
      }
      posAttr.needsUpdate = true;
    } else {
      rainLines.visible = false;
    }

    for (const gull of gulls) {
      if (storm > 0.38 && !gull.keepInStorm) {
        gull.mesh.visible = false;
        continue;
      }
      gull.mesh.visible = true;

      const f = gull.flock;
      const t = elapsed * f.freq * gull.speedScale * (1 + storm * 0.42) + gull.phase;
      const windDrift = Math.sin(elapsed * 0.09 + f.phase) * 14.0 * wStr;
      const cx = focusX * 0.48 + f.cx + wDirX * windDrift;
      const cz = focusZ * 0.48 + f.cz + wDirZ * windDrift;

      const gx = cx + Math.sin(t) * f.rx + Math.cos(t * 2.1 + gull.memberIdx) * (f.rx * 0.24) + gull.offX;
      const gz = cz + Math.sin(t * 2.0) * (f.rz * 0.65) + Math.cos(t * 0.7) * (f.rz * 0.42) + gull.offZ;

      const dx = gx - gull.prevX;
      const dz = gz - gull.prevZ;
      gull.prevX = gx;
      gull.prevZ = gz;

      const cycle = (elapsed + gull.cycleOffset) % gull.cycleLen;
      const effFlapLen = storm > 0.35 ? gull.cycleLen * 0.72 : gull.flapLen;
      const flapBlend = cycle < effFlapLen ? Math.sin((cycle / effFlapLen) * Math.PI) : 0.0;
      const flapFreq = storm > 0.35 ? 12.8 : 9.2 + (gull.memberIdx * 0.7);

      const stormDrop = storm > 0.35 ? -6.5 : 0.0;
      const flapLift = flapBlend * Math.sin(elapsed * flapFreq + gull.flapPhase) * 0.28;
      const gy = Math.max(4.5, f.alt + gull.offAlt + stormDrop + Math.sin(elapsed * 0.9 + gull.flapPhase) * 1.9 + flapLift);
      gull.mesh.position.set(gx, gy, gz);

      if (Math.hypot(dx, dz) > 0.0005) {
        gull.mesh.rotation.y = Math.atan2(dx, dz);
      }
      const bank = Math.cos(t * 2.0) * 0.34 * (0.7 + 0.3 * (1 - flapBlend)) + (storm > 0.35 ? Math.sin(elapsed * 5.2 + gull.flapPhase) * 0.18 : 0);
      gull.mesh.rotation.z = bank;
      gull.mesh.rotation.x = Math.cos(elapsed * 0.9 + gull.flapPhase) * 0.10;

      const glideDihedral = 0.16;
      const flapAngle = glideDihedral * (1 - flapBlend) + Math.sin(elapsed * flapFreq + gull.flapPhase) * (storm > 0.35 ? 0.68 : 0.56) * flapBlend;
      if (gull.wingL) gull.wingL.rotation.z = flapAngle;
      if (gull.wingR) gull.wingR.rotation.z = -flapAngle;
    }

    return { sunDir, lightningFlash };
  }

  return { skyMesh, skyMat, sunDir, update };
}
