// Bille d'Évasion — Moteur 3D PBR 4K (Three.js WebGL2)
// Fidèle aux 5 références : cadre noyer arrondi sculpté (ExtrudeGeometry), couloirs matières riches
// sans couture (100 décors uniques), murs biseautés or 18K avec ombres réalistes, trous creusés profonds,
// bille acier chromé brillant, ponts arqués or, plateformes tournantes gravées ↻, glissières ▲▼/◀◆▶,
// interrupteurs laiton, ponts-levis, boucliers émeraude / lauriers or, arche sortie dorée, particules 60 FPS !
import * as THREE from '../vendor/three.module.js';
import {
  buildFloorPBR, buildFrameWoodTexture, buildGoldMetalTexture, buildTabletopBackdropDataURL,
  buildChromeBallTexture, buildStudioEnvMap, buildChromeBallEnvMap, buildSliderTopTexture,
  buildTurntableTexture, buildCheckpointTexture, buildExitPortalTexture
} from './marbleTextures.js';
import { BALL_RADIUS, WALL_HALF_THICK } from './marblePhysics.js';

// Fusionne un tableau de BufferGeometry en 1 seul draw-call WebGL (60 FPS garantis niveaux 1 à 100 !)
function mergeBufferGeometries(geos) {
  if (!geos || geos.length === 0) return null;
  const normalized = geos.map(g => (g.index ? g.toNonIndexed() : g));
  let totalVerts = 0;
  for (const g of normalized) totalVerts += g.attributes.position.count;

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);

  let vOff = 0;
  for (const g of normalized) {
    const pos = g.attributes.position;
    const cnt = pos.count;
    positions.set(pos.array, vOff * 3);

    if (g.attributes.normal) {
      normals.set(g.attributes.normal.array, vOff * 3);
    }
    if (g.attributes.uv) {
      uvs.set(g.attributes.uv.array, vOff * 2);
    }
    vOff += cnt;
    g.dispose();
  }
  for (const g of geos) {
    if (g.index) g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return merged;
}

// Re-projette proprement les UV en projection boîte/planaire (zéro bande/rayure sur ExtrudeGeometry !)
function applyCleanBoxUVs(geo, scale = 0.28) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.computeVertexNormals();
  const pos = g.attributes.position;
  const nrm = g.attributes.normal;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const ax = Math.abs(nrm.getX(i)), ay = Math.abs(nrm.getY(i)), az = Math.abs(nrm.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) {
      u = x * scale; v = z * scale;
    } else if (ax >= az) {
      u = z * scale; v = y * scale;
    } else {
      u = x * scale; v = y * scale;
    }
    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  if (g !== geo) geo.dispose();
  return g;
}

function createRoundedRectPath(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2, hh = h / 2;
  const cr = Math.min(r, hw * 0.45, hh * 0.45);
  s.moveTo(-hw + cr, -hh);
  s.lineTo(hw - cr, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  s.lineTo(hw, hh - cr);
  s.quadraticCurveTo(hw, hh, hw - cr, hh);
  s.lineTo(-hw + cr, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  s.lineTo(-hw, -hh + cr);
  s.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  return s;
}

function createRoundedFrameGeometry(outerW, outerH, outerR, innerW, innerH, innerR, depth, bevelSize = 0.08) {
  const outer = createRoundedRectPath(outerW, outerH, outerR);
  const inner = new THREE.Path();
  const hw = innerW / 2, hh = innerH / 2;
  const cr = Math.min(innerR, hw * 0.4, hh * 0.4);
  inner.moveTo(-hw + cr, -hh);
  inner.lineTo(hw - cr, -hh);
  inner.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  inner.lineTo(hw, hh - cr);
  inner.quadraticCurveTo(hw, hh, hw - cr, hh);
  inner.lineTo(-hw + cr, hh);
  inner.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  inner.lineTo(-hw, -hh + cr);
  inner.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  outer.holes.push(inner);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 4,
    curveSegments: 16
  });
  geo.rotateX(-Math.PI / 2);
  return applyCleanBoxUVs(geo, 0.24);
}

export class MarbleScene3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.envMap = buildStudioEnvMap(this.renderer);
    this.ballEnvMap = buildChromeBallEnvMap(this.renderer);
    this.scene.environment = this.envMap;

    // Caméra perspective plongeante chic (met en valeur le relief 3D des murs, ponts et trous !)
    this.camera = new THREE.PerspectiveCamera(32, 9 / 16, 0.1, 120);
    this.viewMode = 'home'; // 'home' | 'game'

    this.boardPivot = new THREE.Group();
    this.scene.add(this.boardPivot);

    this.boardGroup = new THREE.Group();
    this.boardPivot.add(this.boardGroup);

    // Lumières studio chaudes réalistes
    this.ambientLight = new THREE.HemisphereLight(0xfff0d2, 0x2c1208, 0.92);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfff0cc, 2.25);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1536, 1536);
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight(0xffcb66, 0.78);
    this.rimLight.position.set(10, 12, -10);
    this.scene.add(this.rimLight);

    // Bille acier chromé miroir étincelant (dôme studio photographique argent + clearcoat façon ref_1..ref_5 !)
    this.ballTex = buildChromeBallTexture();
    this.ballMat = new THREE.MeshPhysicalMaterial({
      map: this.ballTex,
      color: 0xffffff,
      emissive: 0x222a36,
      emissiveIntensity: 0.22,
      metalness: 0.92,
      roughness: 0.085,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMap: this.ballEnvMap,
      envMapIntensity: 1.95
    });
    this.ballMesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_RADIUS * 1.10, 32, 32), this.ballMat);
    this.ballMesh.castShadow = true;
    this.ballMesh.receiveShadow = false;
    this.boardGroup.add(this.ballMesh);

    // Ombre de contact douce sous la bille
    const shCanvas = document.createElement('canvas');
    shCanvas.width = 128; shCanvas.height = 128;
    const sctx = shCanvas.getContext('2d');
    const sg = sctx.createRadialGradient(64, 64, 8, 64, 64, 62);
    sg.addColorStop(0, 'rgba(0,0,0,0.72)');
    sg.addColorStop(0.55, 'rgba(0,0,0,0.32)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    sctx.fillStyle = sg; sctx.fillRect(0, 0, 128, 128);
    this.contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(BALL_RADIUS * 2.9, BALL_RADIUS * 2.9),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shCanvas), transparent: true, depthWrite: false })
    );
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.boardGroup.add(this.contactShadow);

    this.particles = null;
    this.particleSeeds = null;

    this.levelMeshes = [];
    this.disposables = [];
    this.sliderMeshes = [];
    this.turntableMeshes = [];
    this.drawbridgeMeshes = [];
    this.tiltBridgeMeshes = [];
    this.electricArcLines = [];
    this.switchMeshes = [];
    this.checkpointMeshes = [];
    this._tableBgCache = new Map();
    this.exitGlowLight = null;
    this.exitBeacon = null;
    this.hintPathLine = null;
    this.boardW = 5;
    this.boardH = 7;
    this.reduceMotion = false;
    this.tiltVisX = 0;
    this.tiltVisY = 0;

    this.resize();
  }

  _track(obj) { this.disposables.push(obj); return obj; }

  _clearLevel() {
    for (const m of this.levelMeshes) this.boardGroup.remove(m);
    if (this.particles) { this.boardPivot.remove(this.particles); this.particles = null; }
    for (const d of this.disposables) {
      if (d && typeof d.dispose === 'function') d.dispose();
    }
    this.levelMeshes = [];
    this.disposables = [];
    this.sliderMeshes = [];
    this.turntableMeshes = [];
    this.drawbridgeMeshes = [];
    this.tiltBridgeMeshes = [];
    this.electricArcLines = [];
    this.switchMeshes = [];
    this.checkpointMeshes = [];
    this.exitGlowLight = null;
    this.exitBeacon = null;
    this.hintPathLine = null;
  }

  _to3D(lx, ly, lz = 0) {
    return new THREE.Vector3(lx - this.boardW / 2, lz, ly - this.boardH / 2);
  }

  loadLevel(level) {
    this._clearLevel();
    this.level = level;
    this.boardW = level.cols;
    this.boardH = level.rows;
    const decor = level.decor;

    // Arrière-plan de table / décor dynamique UNIQUE pour CHAQUE niveau (zéro monotonie !)
    try {
      const bgEl = document.getElementById('tabletop-bg');
      if (bgEl) {
        let dataUrl = this._tableBgCache.get(decor.levelNumber);
        if (!dataUrl) {
          dataUrl = buildTabletopBackdropDataURL(decor);
          this._tableBgCache.set(decor.levelNumber, dataUrl);
        }
        bgEl.style.backgroundImage = `url("${dataUrl}")`;
        bgEl.style.backgroundColor = decor.table || '#1A0E08';
      }
    } catch {}

    // Lumières adaptées au décor unique de CE niveau
    this.sunLight.color.set(decor.light);
    const sa = decor.sunAngle || 0.6;
    const rad = Math.max(this.boardW, this.boardH) * 1.45;
    this.sunLight.position.set(Math.cos(sa) * rad, rad * 1.32, Math.sin(sa) * rad);
    const shHalf = Math.max(this.boardW, this.boardH) * 0.80;
    this.sunLight.shadow.camera.left = -shHalf;
    this.sunLight.shadow.camera.right = shHalf;
    this.sunLight.shadow.camera.top = shHalf;
    this.sunLight.shadow.camera.bottom = -shHalf;
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = rad * 3.5;
    this.sunLight.shadow.camera.updateProjectionMatrix();

    // Textures PBR uniques sans couture pour CE niveau
    const floorPBR = buildFloorPBR(decor);
    this._track(floorPBR.map); this._track(floorPBR.bumpMap);

    const frameTex = buildFrameWoodTexture(decor);
    this._track(frameTex);
    const goldTex = buildGoldMetalTexture(decor);
    this._track(goldTex);

    const floorMat = this._track(new THREE.MeshStandardMaterial({
      map: floorPBR.map,
      bumpMap: floorPBR.bumpMap,
      bumpScale: 0.028,
      roughness: decor.grain === 'marble' || decor.grain === 'marble_red' ? 0.36 : 0.64,
      metalness: decor.grain === 'brushed_metal' ? 0.38 : 0.06
    }));

    const frameMat = this._track(new THREE.MeshStandardMaterial({
      map: frameTex,
      roughness: 0.38,
      metalness: 0.08,
      envMapIntensity: 0.85
    }));

    // Or 18K jaune-miel riche brossé pour le corps des murs (fidèle aux 5 refs !)
    const wallSideMat = this._track(new THREE.MeshStandardMaterial({
      map: goldTex,
      color: new THREE.Color(decor.wall),
      emissive: new THREE.Color(0x3a2304),
      emissiveIntensity: 0.22,
      metalness: 0.72,
      roughness: 0.26,
      envMapIntensity: 1.38
    }));

    // Sommet biseauté or jaune lumineux (éclat or 18K franc, jamais rayé ni crayeux !)
    const wallCapMat = this._track(new THREE.MeshStandardMaterial({
      map: goldTex,
      color: new THREE.Color(decor.wallSpec),
      emissive: new THREE.Color(0x523708),
      emissiveIntensity: 0.28,
      metalness: 0.78,
      roughness: 0.18,
      envMapIntensity: 1.55
    }));

    const wallBaseShadowMat = this._track(new THREE.MeshStandardMaterial({
      color: 0x351c06,
      metalness: 0.58,
      roughness: 0.48
    }));

    // 1) Sol du plateau principal (zéro couture) + socle ombré sous le plateau
    const floorMesh = new THREE.Mesh(
      this._track(new THREE.BoxGeometry(this.boardW + 0.14, 0.30, this.boardH + 0.14)),
      floorMat
    );
    floorMesh.position.set(0, -0.15, 0);
    floorMesh.receiveShadow = true;
    this._add(floorMesh);

    // 2) Vrai cadre extérieur en noyer sculpté ARRONDl aux 4 coins (ExtrudeGeometry sans couture UV !)
    const F = 0.48;
    const outerFrameGeo = this._track(
      createRoundedFrameGeometry(
        this.boardW + F * 2,
        this.boardH + F * 2,
        0.58,
        this.boardW - 0.02,
        this.boardH - 0.02,
        0.16,
        0.46,
        0.09
      )
    );
    const outerFrame = new THREE.Mesh(outerFrameGeo, frameMat);
    outerFrame.position.set(0, -0.06, 0);
    outerFrame.castShadow = true;
    outerFrame.receiveShadow = true;
    this._add(outerFrame);

    // Moulure dorée continue arrondie incrustée sur le rebord du cadre en noyer (UV propres = zéro bande !)
    const goldRimGeo = this._track(
      createRoundedFrameGeometry(
        this.boardW + 0.20,
        this.boardH + 0.20,
        0.26,
        this.boardW + 0.04,
        this.boardH + 0.04,
        0.16,
        0.06,
        0.025
      )
    );
    const goldRim = new THREE.Mesh(goldRimGeo, wallCapMat);
    goldRim.position.set(0, 0.43, 0);
    this._add(goldRim);

    // 4 rivets d'orfèvrerie en laiton poli aux 4 coins du cadre bois (détail luxe ref_3 !)
    const rivetGeos = [];
    const rx = this.boardW / 2 + 0.28, rz = this.boardH / 2 + 0.28;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rg = new THREE.SphereGeometry(0.082, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
        rg.translate(sx * rx, 0.465, sz * rz);
        rivetGeos.push(rg);
      }
    }
    const rivetsMerged = mergeBufferGeometries(rivetGeos);
    if (rivetsMerged) {
      const rivetsMesh = new THREE.Mesh(this._track(rivetsMerged), wallCapMat);
      rivetsMesh.castShadow = true;
      this._add(rivetsMesh);
    }

    // 3) Murs intérieurs biseautés épais en or 18K — FUSIONNÉS en 3 draw-calls uniques (60 FPS constants !)
    const WH = 0.36;
    const T = WALL_HALF_THICK * 2;
    const wallBaseGeos = [];
    const wallBodyGeos = [];
    const wallCapGeos = [];

    const addWallSeg = (x1, y1, x2, y2) => {
      const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
      const lenX = Math.abs(x2 - x1) + T;
      const lenY = Math.abs(y2 - y1) + T;
      const pBase = this._to3D(cx, cy, 0.025);
      const pBody = this._to3D(cx, cy, WH / 2);
      const pCap = this._to3D(cx, cy, WH + 0.022);

      const gBase = new THREE.BoxGeometry(lenX + 0.03, 0.05, lenY + 0.03);
      gBase.translate(pBase.x, pBase.y, pBase.z);
      wallBaseGeos.push(gBase);

      const gBody = new THREE.BoxGeometry(lenX, WH, lenY);
      gBody.translate(pBody.x, pBody.y, pBody.z);
      wallBodyGeos.push(gBody);

      // Chanfrein continu jusqu'aux jonctions en T et L (zéro coupure sombre aux angles !)
      const capW = lenX > lenY ? lenX - 0.025 : Math.max(0.09, lenX - 0.042);
      const capD = lenY > lenX ? lenY - 0.025 : Math.max(0.09, lenY - 0.042);
      const gCap = new THREE.BoxGeometry(capW, 0.055, capD);
      gCap.translate(pCap.x, pCap.y, pCap.z);
      wallCapGeos.push(gCap);
    };

    // Bordure intérieure dorée fine contre le cadre bois
    addWallSeg(0, 0, this.boardW, 0);
    addWallSeg(0, this.boardH, this.boardW, this.boardH);
    addWallSeg(0, 0, 0, this.boardH);
    addWallSeg(this.boardW, 0, this.boardW, this.boardH);

    const electricSet = new Set((level.electricWalls || []).map(ew => `${ew.type}:${ew.c},${ew.r}`));

    // Fusionne les murs horizontaux contigus (hors segments électriques rendus à part)
    for (let r = 1; r < level.rows; r++) {
      let c = 0;
      while (c < level.cols) {
        if (!level.walls.hWalls[r][c] || electricSet.has(`h:${c},${r}`)) { c++; continue; }
        const startC = c;
        while (c < level.cols && level.walls.hWalls[r][c] && !electricSet.has(`h:${c},${r}`)) c++;
        addWallSeg(startC, r, c, r);
      }
    }
    // Fusionne les murs verticaux contigus (hors segments électriques)
    for (let c = 1; c < level.cols; c++) {
      let r = 0;
      while (r < level.rows) {
        if (!level.walls.vWalls[r][c] || electricSet.has(`v:${c},${r}`)) { r++; continue; }
        const startR = r;
        while (r < level.rows && level.walls.vWalls[r][c] && !electricSet.has(`v:${c},${r}`)) r++;
        addWallSeg(c, startR, c, r);
      }
    }

    // 3b) Murs ÉLECTRIQUES haute tension (corps bleu cobalt + bobines isolateurs + éclairs cyan animés 60 FPS !)
    if (level.electricWalls && level.electricWalls.length > 0) {
      const elecBodyMat = this._track(new THREE.MeshStandardMaterial({
        color: 0x0e2a4a, emissive: 0x0088ff, emissiveIntensity: 0.72, metalness: 0.72, roughness: 0.22
      }));
      const elecCapMat = this._track(new THREE.MeshStandardMaterial({
        color: 0x62f2ff, emissive: 0x00d8ff, emissiveIntensity: 1.35, metalness: 0.4, roughness: 0.15
      }));
      const elecGlowMat = this._track(new THREE.MeshBasicMaterial({
        color: 0x26e8ff, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      const arcMat = this._track(new THREE.LineBasicMaterial({ color: 0xb8fbff }));
      const coilGeo = this._track(new THREE.CylinderGeometry(0.068, 0.075, 0.44, 10));

      for (const ew of level.electricWalls) {
        const x1 = ew.c, y1 = ew.r;
        const x2 = ew.type === 'h' ? ew.c + 1 : ew.c;
        const y2 = ew.type === 'v' ? ew.r + 1 : ew.r;
        const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
        const lenX = Math.abs(x2 - x1) + T;
        const lenY = Math.abs(y2 - y1) + T;

        const body = new THREE.Mesh(this._track(new THREE.BoxGeometry(lenX, WH, lenY)), elecBodyMat);
        body.position.copy(this._to3D(cx, cy, WH / 2));
        body.castShadow = true;
        this._add(body);

        const cap = new THREE.Mesh(this._track(new THREE.BoxGeometry(Math.max(0.09, lenX - 0.02), 0.06, Math.max(0.09, lenY - 0.02))), elecCapMat);
        cap.position.copy(this._to3D(cx, cy, WH + 0.024));
        this._add(cap);

        // Halo bleu électrique sur le sol le long du mur (avertissement ultra-lisible !)
        const glowW = ew.type === 'h' ? lenX + 0.06 : 0.44;
        const glowD = ew.type === 'v' ? lenY + 0.06 : 0.44;
        const floorGlow = new THREE.Mesh(this._track(new THREE.PlaneGeometry(glowW, glowD)), elecGlowMat);
        floorGlow.rotation.x = -Math.PI / 2;
        floorGlow.position.copy(this._to3D(cx, cy, 0.009));
        this._add(floorGlow);

        // 2 bobines Tesla aux extrémités
        for (const [px, py] of [[x1, y1], [x2, y2]]) {
          const coil = new THREE.Mesh(coilGeo, wallCapMat);
          coil.position.copy(this._to3D(px, py, 0.22));
          this._add(coil);
        }

        // Éclair zig-zag animé au-dessus du mur électrique
        const segs = 9;
        const pts = new Float32Array(segs * 3);
        const arcGeo = this._track(new THREE.BufferGeometry());
        arcGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
        const arcLine = new THREE.Line(arcGeo, arcMat);
        this._add(arcLine);
        this.electricArcLines.push({
          line: arcLine,
          p1: this._to3D(x1, y1, WH + 0.09),
          p2: this._to3D(x2, y2, WH + 0.09),
          isH: ew.type === 'h',
          seed: ew.c * 13 + ew.r * 29
        });
      }
    }

    const baseGeoM = mergeBufferGeometries(wallBaseGeos);
    if (baseGeoM) this._add(new THREE.Mesh(this._track(baseGeoM), wallBaseShadowMat));

    const bodyGeoM = mergeBufferGeometries(wallBodyGeos);
    if (bodyGeoM) {
      const m = new THREE.Mesh(this._track(bodyGeoM), wallSideMat);
      m.castShadow = true; m.receiveShadow = true;
      this._add(m);
    }

    const capGeoM = mergeBufferGeometries(wallCapGeos);
    if (capGeoM) {
      const m = new THREE.Mesh(this._track(capGeoM), wallCapMat);
      m.receiveShadow = true;
      this._add(m);
    }

    // 4) Trous noirs profonds creusés dans le bois — FUSIONNÉS en 3 draw-calls uniques !
    const holeRimMat = this._track(new THREE.MeshStandardMaterial({
      color: 0x260d06, roughness: 0.42, metalness: 0.25
    }));
    const holeVoidMat = this._track(new THREE.MeshBasicMaterial({ color: 0x020101 }));
    const holeWarnMat = this._track(new THREE.MeshStandardMaterial({
      color: 0xd9a134, roughness: 0.30, metalness: 0.78
    }));
    const holeVoidGeos = [], holeBevelGeos = [], holeLipGeos = [];
    for (const h of level.holes) {
      const p = this._to3D(h.x, h.y, 0.004);
      const disc = new THREE.CircleGeometry(h.r * 0.96, 28);
      disc.rotateX(-Math.PI / 2);
      disc.translate(p.x, p.y, p.z);
      holeVoidGeos.push(disc);

      const bevel = new THREE.RingGeometry(h.r * 0.94, h.r * 1.13, 28);
      bevel.rotateX(-Math.PI / 2);
      bevel.translate(p.x, p.y + 0.002, p.z);
      holeBevelGeos.push(bevel);

      const lip = new THREE.TorusGeometry(h.r * 1.07, 0.018, 8, 28);
      lip.rotateX(Math.PI / 2);
      lip.translate(p.x, p.y + 0.006, p.z);
      holeLipGeos.push(lip);
    }
    const hVoidM = mergeBufferGeometries(holeVoidGeos);
    if (hVoidM) this._add(new THREE.Mesh(this._track(hVoidM), holeVoidMat));
    const hBevM = mergeBufferGeometries(holeBevelGeos);
    if (hBevM) this._add(new THREE.Mesh(this._track(hBevM), holeRimMat));
    const hLipM = mergeBufferGeometries(holeLipGeos);
    if (hLipM) this._add(new THREE.Mesh(this._track(hLipM), holeWarnMat));

    // 5) Marqueur de départ doré (flèche chaude lumineuse)
    this._buildStartMarker(level.start.c + 0.5, level.start.r + 0.5);

    // 6) Sortie lumineuse dorée sculptée (arche double porte laurier + rayonnement chaud ref_1 & ref_5 !)
    this._buildExitPortal(level.exit.c + 0.5, level.exit.r + 0.5, wallCapMat, level.id === 100);

    // 7) Zones spéciales (tapis vitesse doré / velours frein)
    for (const z of level.zones) {
      const col = z.type === 'boost' ? 0xeaa628 : 0x1e5c8a;
      const zMat = this._track(new THREE.MeshStandardMaterial({
        color: col, emissive: col, emissiveIntensity: 0.25, roughness: 0.32, metalness: 0.52, transparent: true, opacity: 0.76
      }));
      const zm = new THREE.Mesh(this._track(new THREE.PlaneGeometry(0.76, 0.76)), zMat);
      zm.rotation.x = -Math.PI / 2;
      zm.position.copy(this._to3D(z.c + 0.5, z.r + 0.5, 0.008));
      this._add(zm);
    }

    // 8) Ponts arqués dorés 3D (planches or brossé + traverses noyer + garde-corps dorés, fidèles à ref_3 !)
    for (const b of level.bridges) {
      const grp = new THREE.Group();
      grp.position.copy(this._to3D(b.c + 0.5, b.r + 0.5, 0));
      if (b.dir === 'v') grp.rotation.y = Math.PI / 2;
      for (let i = -3; i <= 3; i++) {
        const u = i / 3.3;
        const archY = Math.cos(u * Math.PI * 0.5) * 0.25;
        const slope = -Math.sin(u * Math.PI * 0.5) * 0.38;
        const mat = i % 2 === 0 ? wallCapMat : wallSideMat;
        const plank = new THREE.Mesh(this._track(new THREE.BoxGeometry(0.145, 0.055, 0.64)), mat);
        plank.position.set(u * 0.44, archY, 0);
        plank.rotation.z = slope;
        plank.castShadow = true; plank.receiveShadow = true;
        grp.add(plank);
      }
      for (const side of [-0.33, 0.33]) {
        const rail = new THREE.Mesh(this._track(new THREE.BoxGeometry(0.88, 0.09, 0.055)), wallCapMat);
        rail.position.set(0, 0.25, side);
        rail.castShadow = true;
        grp.add(rail);
        for (const end of [-0.42, 0.42]) {
          const post = new THREE.Mesh(this._track(new THREE.SphereGeometry(0.065, 12, 10)), wallCapMat);
          post.position.set(end, 0.15, side);
          grp.add(post);
        }
      }
      this._add(grp);
    }

    // 8b) Ponts BASCULANTS mécaniques 3D au-dessus d'un gouffre (1 niveau sur 3 !)
    for (const tb of (level.tiltBridges || [])) {
      const root = new THREE.Group();
      root.position.copy(this._to3D(tb.c + 0.5, tb.r + 0.5, 0));
      if (tb.dir === 'v') root.rotation.y = Math.PI / 2;

      // Gouffre noir profond encadré de laiton sous le tablier basculant
      const pit = new THREE.Mesh(this._track(new THREE.PlaneGeometry(0.76, 0.72)), holeVoidMat);
      pit.rotation.x = -Math.PI / 2;
      pit.position.y = 0.005;
      root.add(pit);
      const pitBorder = new THREE.Mesh(this._track(new THREE.BoxGeometry(0.84, 0.025, 0.80)), holeRimMat);
      pitBorder.position.y = 0.002;
      root.add(pitBorder);

      // Axe charnière en laiton à une extrémité
      const hingePin = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.048, 0.048, 0.78, 12)), wallCapMat);
      hingePin.rotation.x = Math.PI / 2;
      hingePin.position.set(-0.39, 0.055, 0);
      root.add(hingePin);

      // Pivot articulé du tablier basculant
      const pivot = new THREE.Group();
      pivot.position.set(-0.39, 0.055, 0);
      const deckMat = this._track(new THREE.MeshStandardMaterial({
        color: 0xd99b2e, emissive: 0x3b2204, emissiveIntensity: 0.28, metalness: 0.68, roughness: 0.28
      }));
      const deck = new THREE.Mesh(this._track(new THREE.BoxGeometry(0.78, 0.065, 0.68)), deckMat);
      deck.position.set(0.39, 0, 0);
      deck.castShadow = true; deck.receiveShadow = true;
      pivot.add(deck);

      // 2 bandes lumineuses d'état (vert = sûr, orange = alerte, rouge = ouvert)
      const ledMat = this._track(new THREE.MeshBasicMaterial({ color: 0x38ff8c }));
      for (const side of [-0.31, 0.31]) {
        const strip = new THREE.Mesh(this._track(new THREE.BoxGeometry(0.72, 0.032, 0.06)), ledMat);
        strip.position.set(0.39, 0.032, side);
        pivot.add(strip);
      }
      root.add(pivot);
      this._add(root);
      this.tiltBridgeMeshes.push({ pivot, ledMat });
    }

    // 9) Plateformes tournantes en laiton gravé avec flèches courbes ↻ (fidèles à ref_4 Niveau 60 !)
    for (const tt of level.turntables) {
      const grp = new THREE.Group();
      grp.position.copy(this._to3D(tt.c + 0.5, tt.r + 0.5, 0.032));
      const ttTex = this._track(buildTurntableTexture(tt.speed >= 0 ? 1 : -1));
      const discMat = this._track(new THREE.MeshStandardMaterial({
        map: ttTex, metalness: 0.65, roughness: 0.30, envMapIntensity: 1.15
      }));
      const disc = new THREE.Mesh(
        this._track(new THREE.CylinderGeometry(tt.radius, tt.radius * 1.04, 0.065, 36)),
        [wallSideMat, discMat, wallSideMat]
      );
      disc.receiveShadow = true;
      grp.add(disc);
      const ring = new THREE.Mesh(this._track(new THREE.TorusGeometry(tt.radius * 0.96, 0.032, 10, 36)), wallCapMat);
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.036;
      grp.add(ring);
      const hub = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.08, 0.10, 0.11, 18)), wallCapMat);
      hub.position.y = 0.055; grp.add(hub);
      this._add(grp);
      this.turntableMeshes.push(grp);
    }

    // 10) Barrières coulissantes dorées sur tiges acier poli avec symboles ▲▼ / ◀◆▶ (fidèles à ref_5 Niveau 100 !)
    const steelMat = this._track(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.12 }));
    const texSliderH = level.sliders.some(s => s.axis === 'h') ? this._track(buildSliderTopTexture('h')) : null;
    const texSliderV = level.sliders.some(s => s.axis === 'v') ? this._track(buildSliderTopTexture('v')) : null;
    for (const sl of level.sliders) {
      const rodLen = sl.span + 0.34;
      const rod = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.034, 0.034, rodLen, 14)), steelMat);
      rod.position.copy(this._to3D(sl.c + 0.5, sl.r + 0.5, 0.21));
      if (sl.axis === 'h') rod.rotation.z = Math.PI / 2;
      else rod.rotation.x = Math.PI / 2;
      this._add(rod);
      // 2 embouts acier aux extrémités de la tige
      for (const sgn of [-1, 1]) {
        const capEnd = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 12)), wallCapMat);
        const ox = sl.axis === 'h' ? sgn * (rodLen / 2) : 0;
        const oy = sl.axis === 'v' ? sgn * (rodLen / 2) : 0;
        capEnd.position.copy(this._to3D(sl.c + 0.5 + ox, sl.r + 0.5 + oy, 0.21));
        if (sl.axis === 'h') capEnd.rotation.z = Math.PI / 2;
        else capEnd.rotation.x = Math.PI / 2;
        this._add(capEnd);
      }

      const bw = sl.axis === 'h' ? 0.50 : 0.26;
      const bd = sl.axis === 'v' ? 0.50 : 0.26;
      const topMat = this._track(new THREE.MeshStandardMaterial({
        map: sl.axis === 'h' ? texSliderH : texSliderV,
        metalness: 0.62, roughness: 0.28
      }));
      const block = new THREE.Mesh(
        this._track(new THREE.BoxGeometry(bw, 0.30, bd)),
        [wallSideMat, wallSideMat, topMat, wallSideMat, wallSideMat, wallSideMat]
      );
      block.castShadow = true; block.receiveShadow = true;
      block.position.copy(this._to3D(sl.c + 0.5, sl.r + 0.5, 0.17));
      this._add(block);
      this.sliderMeshes.push(block);
    }

    // 11) Interrupteurs mécaniques à levier laiton (fidèles à ref_4 Niveau 60 !)
    for (const sw of level.switches) {
      const grp = new THREE.Group();
      grp.position.copy(this._to3D(sw.c + 0.5, sw.r + 0.5, 0.02));
      const plate = new THREE.Mesh(this._track(new THREE.BoxGeometry(0.48, 0.07, 0.48)), wallCapMat);
      plate.castShadow = true;
      grp.add(plate);
      const leverPivot = new THREE.Group();
      leverPivot.position.y = 0.04;
      const stick = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.034, 0.044, 0.30, 12)), steelMat);
      stick.position.y = 0.15;
      leverPivot.add(stick);
      const knobMat = this._track(new THREE.MeshStandardMaterial({ color: 0xffc83d, emissive: 0xd96b00, emissiveIntensity: 0.5, metalness: 0.72, roughness: 0.2 }));
      const knob = new THREE.Mesh(this._track(new THREE.SphereGeometry(0.095, 16, 16)), knobMat);
      knob.position.y = 0.30;
      leverPivot.add(knob);
      leverPivot.rotation.z = -0.45;
      grp.add(leverPivot);
      this._add(grp);
      this.switchMeshes.push({ sw, pivot: leverPivot, knobMat, active: false });
    }

    // 12) Portes / Ponts-levis rétractables reliés aux interrupteurs
    for (const db of level.drawbridges) {
      const w = db.dir === 'h' ? 0.26 : 0.88;
      const d = db.dir === 'v' ? 0.26 : 0.88;
      const mat = this._track(new THREE.MeshStandardMaterial({
        color: 0xe69528, emissive: 0x7a2a00, emissiveIntensity: 0.4, metalness: 0.78, roughness: 0.24
      }));
      const gate = new THREE.Mesh(this._track(new THREE.BoxGeometry(w, 0.35, d)), mat);
      gate.position.copy(this._to3D(db.c + 0.5, db.r + 0.5, 0.18));
      gate.castShadow = true;
      this._add(gate);
      this.drawbridgeMeshes.push({ db, mesh: gate, mat });
    }

    // 13) Points de contrôle sculptés (Bouclier émeraude ref_4 OU Médaillon laurier doré ref_5 !)
    for (const cp of level.checkpoints) {
      const cpTex = this._track(buildCheckpointTexture(cp.style));
      const isLaurel = cp.style === 'laurel';
      const mat = this._track(new THREE.MeshStandardMaterial({
        map: cpTex,
        emissive: isLaurel ? 0xd99214 : 0x10a848,
        emissiveIntensity: 0.32,
        metalness: 0.35, roughness: 0.28
      }));
      const pad = new THREE.Mesh(
        this._track(new THREE.CylinderGeometry(0.35, 0.38, 0.045, 28)),
        [wallCapMat, mat, wallCapMat]
      );
      pad.position.copy(this._to3D(cp.c + 0.5, cp.r + 0.5, 0.025));
      const ring = new THREE.Mesh(this._track(new THREE.TorusGeometry(0.36, 0.032, 10, 28)), wallCapMat);
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.028;
      pad.add(ring);
      this._add(pad);
      this.checkpointMeshes.push({ pad, mat, active: false });
    }

    // 14) Particules ambiantes vivantes 60 FPS (teintées selon chaque niveau !)
    this._buildAmbientParticles(decor.world, decor.particleHex);

    this._fitCamera();
  }

  _buildStartMarker(lx, ly) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    // Anneau lumineux doré fin autour de la case de départ (met en valeur la bille chromée sans la ternir !)
    const g = ctx.createRadialGradient(64, 64, 24, 64, 64, 58);
    g.addColorStop(0, 'rgba(255,215,100,0.0)');
    g.addColorStop(0.58, 'rgba(255,210,92,0.52)');
    g.addColorStop(0.80, 'rgba(220,130,30,0.22)');
    g.addColorStop(1, 'rgba(220,130,30,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(255,232,148,0.88)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(64, 64, 42, 0, Math.PI * 2); ctx.stroke();
    const tex = this._track(new THREE.CanvasTexture(c));
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(
      this._track(new THREE.PlaneGeometry(0.76, 0.76)),
      this._track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }))
    );
    m.rotation.x = -Math.PI / 2;
    m.position.copy(this._to3D(lx, ly, 0.011));
    this._add(m);
  }

  _buildExitPortal(lx, ly, goldMat, isFinal = false) {
    const grp = new THREE.Group();
    grp.position.copy(this._to3D(lx, ly, 0.012));

    const tex = this._track(buildExitPortalTexture(isFinal));
    const pad = new THREE.Mesh(
      this._track(new THREE.PlaneGeometry(0.94, 0.94)),
      this._track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }))
    );
    pad.rotation.x = -Math.PI / 2;
    grp.add(pad);

    // Arche dorée 3D en relief encadrant la sortie (fidèle à ref_1 & ref_5 !)
    const arch = new THREE.Mesh(this._track(new THREE.TorusGeometry(0.36, 0.055, 14, 28, Math.PI)), goldMat);
    arch.position.set(0, 0.08, -0.18);
    arch.castShadow = true;
    grp.add(arch);

    // 2 petits piliers dorés à la base de l'arche
    for (const sx of [-0.36, 0.36]) {
      const pil = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.058, 0.068, 0.22, 12)), goldMat);
      pil.position.set(sx, 0.11, -0.18);
      grp.add(pil);
    }

    this.exitGlowLight = new THREE.PointLight(0xffc93c, 2.6, 3.6);
    this.exitGlowLight.position.set(0, 0.46, 0.05);
    grp.add(this.exitGlowLight);

    this.exitBeacon = arch;
    this._add(grp);
  }

  _buildAmbientParticles(world, customHex = null) {
    const count = 42;
    const pos = new Float32Array(count * 3);
    this.particleSeeds = [];
    for (let i = 0; i < count; i++) {
      const px = (Math.random() - 0.5) * (this.boardW + 2.5);
      const py = 0.25 + Math.random() * 2.4;
      const pz = (Math.random() - 0.5) * (this.boardH + 2.5);
      pos[i * 3] = px; pos[i * 3 + 1] = py; pos[i * 3 + 2] = pz;
      this.particleSeeds.push({ x: px, y: py, z: pz, sp: 0.35 + Math.random() * 0.75, ph: Math.random() * Math.PI * 2 });
    }
    const geo = this._track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = this._track(new THREE.PointsMaterial({
      color: customHex || world.particleColor,
      size: world.particleType === 'embers' ? 0.11 : 0.082,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    this.particles = new THREE.Points(geo, mat);
    this.boardPivot.add(this.particles);
  }

  showHintPath(pathCells) {
    if (this.hintPathLine) {
      this.boardGroup.remove(this.hintPathLine);
      this.hintPathLine = null;
    }
    if (!pathCells || pathCells.length < 2) return;
    const pts = pathCells.map(p => this._to3D(p.c + 0.5, p.r + 0.5, 0.09));
    const geo = this._track(new THREE.BufferGeometry().setFromPoints(pts));
    const mat = this._track(new THREE.LineBasicMaterial({ color: 0xffe478, transparent: true, opacity: 0.95 }));
    this.hintPathLine = new THREE.Line(geo, mat);
    this._add(this.hintPathLine);
  }

  _add(mesh) {
    this.boardGroup.add(mesh);
    this.levelMeshes.push(mesh);
  }

  setViewMode(mode) {
    if (this.viewMode !== mode) {
      this.viewMode = mode;
      this._fitCamera();
    }
  }

  _fitCamera() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    const aspect = Math.max(0.35, w / Math.max(1, h));
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();

    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const totalW = this.boardW + 1.24;
    const totalH = this.boardH + 1.36;
    const isPortrait = aspect < 1;

    if (this.viewMode === 'home') {
      if (isPortrait) {
        // Accueil Portrait : plateau 100 % visible entre "100 niveaux" en haut et "JOUER" en bas (0 chevauchement !)
        const vMargin = 1.76;
        const hMargin = 1.18;
        const distV = (totalH * vMargin / 2) / Math.tan(fovRad / 2);
        const distH = (totalW * hMargin / 2) / (Math.tan(fovRad / 2) * aspect);
        const dist = Math.max(distV, distH);
        this.camera.position.set(0, dist * 0.99, dist * 0.125 + 0.52);
        this.camera.lookAt(0, 0, 0.52);
      } else {
        // Accueil Paysage & PC 16:9 : plateau majestueux sur la MOITIÉ GAUCHE, boutons sur la MOITIÉ DROITE !
        const vMargin = 1.30;
        const hMargin = 2.18;
        const distV = (totalH * vMargin / 2) / Math.tan(fovRad / 2);
        const distH = (totalW * hMargin / 2) / (Math.tan(fovRad / 2) * aspect);
        const dist = Math.max(distV, distH);
        // Décaler le regard vers +X place visuellement le plateau sur la gauche de l'écran !
        const visW = 2 * dist * Math.tan(fovRad / 2) * aspect;
        const shiftX = visW * 0.21;
        this.camera.position.set(shiftX, dist * 0.99, dist * 0.125 - 0.18);
        this.camera.lookAt(shiftX, 0, -0.18);
      }
      return;
    }

    // Gameplay actif : cadrage optimal sans jamais chevaucher le HUD haut/bas ni Dynamic Island !
    if (isPortrait) {
      const safeTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe-top')) || 0;
      const safeBottom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe-bottom')) || 0;
      const safeRatio = (safeTop + safeBottom) / Math.max(400, h);
      const vMargin = 1.34 + safeRatio * 0.85;
      const hMargin = 1.05;
      const distV = (totalH * vMargin / 2) / Math.tan(fovRad / 2);
      const distH = (totalW * hMargin / 2) / (Math.tan(fovRad / 2) * aspect);
      const dist = Math.max(distV, distH);
      const zBias = safeTop > 30 ? -0.12 : 0.04;
      this.camera.position.set(0, dist * 0.99, dist * 0.125 + zBias);
      this.camera.lookAt(0, 0, zBias);
    } else {
      const vMargin = h <= 520 ? 1.32 : 1.36;
      const hMargin = 1.24;
      const distV = (totalH * vMargin / 2) / Math.tan(fovRad / 2);
      const distH = (totalW * hMargin / 2) / (Math.tan(fovRad / 2) * aspect);
      const dist = Math.max(distV, distH);
      this.camera.position.set(0, dist * 0.99, dist * 0.125 - 0.22);
      this.camera.lookAt(0, 0, -0.22);
    }
  }

  resize() {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    const parent = this.canvas.parentElement;
    const w = Math.max(1, parent ? parent.clientWidth : window.innerWidth);
    const h = Math.max(1, parent ? parent.clientHeight : window.innerHeight);
    this.renderer.setSize(w, h, false);
    this._fitCamera();
  }

  syncAndRender(physics, tiltX, tiltY, dt, nowSec) {
    const bPos = this._to3D(physics.x, physics.y, physics.z);
    this.ballMesh.position.copy(bPos);
    this.ballMesh.quaternion.copy(physics.quat);
    this.ballMesh.visible = physics.z > -0.65;

    const shadowScale = Math.max(0.35, 1 - Math.max(0, physics.z - BALL_RADIUS) * 1.1);
    this.contactShadow.position.set(bPos.x, 0.008, bPos.z);
    this.contactShadow.scale.setScalar(shadowScale);
    this.contactShadow.visible = physics.state === 'playing';

    const targetRotZ = this.reduceMotion ? 0 : -tiltX * 0.040;
    const targetRotX = this.reduceMotion ? 0 : tiltY * 0.040;
    this.tiltVisX += (targetRotX - this.tiltVisX) * Math.min(1, dt * 8);
    this.tiltVisY += (targetRotZ - this.tiltVisY) * Math.min(1, dt * 8);
    this.boardPivot.rotation.set(this.tiltVisX, 0, this.tiltVisY);

    for (let i = 0; i < this.sliderMeshes.length; i++) {
      const s = physics.sliderStates[i];
      if (!s) continue;
      this.sliderMeshes[i].position.copy(this._to3D(s.posX, s.posY, 0.17));
    }

    for (let i = 0; i < this.turntableMeshes.length; i++) {
      const t = physics.turntableStates[i];
      if (!t) continue;
      this.turntableMeshes[i].rotation.y = -t.angle;
    }

    for (const sm of this.switchMeshes) {
      const on = physics.activatedSwitches.has(sm.sw.target);
      const targetAngle = on ? 0.45 : -0.45;
      sm.pivot.rotation.z += (targetAngle - sm.pivot.rotation.z) * Math.min(1, dt * 10);
      if (on && !sm.active) {
        sm.active = true;
        sm.knobMat.color.setHex(0x38ff8c);
        sm.knobMat.emissive.setHex(0x14b855);
      }
    }

    for (let i = 0; i < this.drawbridgeMeshes.length; i++) {
      const dm = this.drawbridgeMeshes[i];
      const st = physics.drawbridgeStates[i];
      if (!st) continue;
      dm.mesh.position.y = 0.18 - st.openAmount * 0.34;
      dm.mesh.visible = st.openAmount < 0.96;
    }

    // Animation 60 FPS des ponts basculants (relèvement sur charnière + voyants vert/orange/rouge)
    for (let i = 0; i < this.tiltBridgeMeshes.length; i++) {
      const tm = this.tiltBridgeMeshes[i];
      const st = physics.tiltBridgeStates?.[i];
      if (!st) continue;
      const jitter = st.warning ? Math.sin(nowSec * 36) * 0.045 : 0;
      tm.pivot.rotation.z = st.openRatio * 1.18 + jitter;
      if (st.openRatio > 0.45) {
        tm.ledMat.color.setHex(0xff3b3b);
      } else if (st.warning) {
        tm.ledMat.color.setHex(Math.floor(nowSec * 10) % 2 === 0 ? 0xffae19 : 0xffe484);
      } else {
        tm.ledMat.color.setHex(0x38ff8c);
      }
    }

    // Animation 60 FPS des arcs électriques cyan sur les murs haute tension
    if (this.electricArcLines && this.electricArcLines.length > 0) {
      for (const arc of this.electricArcLines) {
        const attr = arc.line.geometry.getAttribute('position');
        const count = attr.count;
        for (let k = 0; k < count; k++) {
          const t = k / (count - 1);
          const bx = arc.p1.x + (arc.p2.x - arc.p1.x) * t;
          const by = arc.p1.y + (arc.p2.y - arc.p1.y) * t;
          const bz = arc.p1.z + (arc.p2.z - arc.p1.z) * t;
          const mid = (k === 0 || k === count - 1) ? 0 : 1;
          const jag = mid * Math.sin(nowSec * 34 + k * 2.7 + arc.seed) * 0.055;
          const jagY = mid * Math.abs(Math.cos(nowSec * 29 + k * 3.1 + arc.seed)) * 0.065;
          attr.setXYZ(k, bx + (arc.isH ? 0 : jag), by + jagY, bz + (arc.isH ? jag : 0));
        }
        attr.needsUpdate = true;
      }
    }

    // Flash bleu électrique sur la bille lorsqu'elle touche un mur électrique
    if (physics.state === 'shocked') {
      this.ballMat.emissive.setHex(Math.floor(nowSec * 24) % 2 === 0 ? 0x20e8ff : 0xffffff);
      this.ballMat.emissiveIntensity = 1.65;
    } else if (this.ballMat.emissiveIntensity > 0.25) {
      this.ballMat.emissive.setHex(0x222a36);
      this.ballMat.emissiveIntensity = 0.22;
    }

    for (let i = 0; i < this.checkpointMeshes.length; i++) {
      const cm = this.checkpointMeshes[i];
      const on = physics.activatedCheckpoints.has(i);
      cm.mat.emissiveIntensity = on ? (0.80 + Math.sin(nowSec * 5) * 0.25) : 0.28;
    }

    if (this.exitGlowLight) {
      this.exitGlowLight.intensity = 2.4 + Math.sin(nowSec * 3.4) * 0.48;
    }
    if (this.exitBeacon) {
      this.exitBeacon.scale.setScalar(1 + Math.sin(nowSec * 3.4) * 0.03);
    }

    if (this.particles && this.particleSeeds && !this.reduceMotion) {
      const attr = this.particles.geometry.getAttribute('position');
      for (let i = 0; i < this.particleSeeds.length; i++) {
        const s = this.particleSeeds[i];
        const y = ((s.y + nowSec * 0.18 * s.sp) % 2.6) + 0.15;
        const x = s.x + Math.sin(nowSec * 0.8 * s.sp + s.ph) * 0.28;
        const z = s.z + Math.cos(nowSec * 0.7 * s.sp + s.ph) * 0.28;
        attr.setXYZ(i, x, y, z);
      }
      attr.needsUpdate = true;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
