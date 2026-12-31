// Les Corsaires de l'Archipel — Îles sculptées & Architecture Pirate HD 2026 (Atlas 2048 px = 1 draw call!)
// 1. Reconstruction HD des cabanes pirates sur pilotis (planches bois vieilli, volets persiennes,
//    vitres dorées éclairées, porte chêne ferrée, toit chaume tressé avec poutres apparentes, véranda & tonneaux) ;
// 2. Reconstruction HD des pontons marins (planches irrégulières texturées, pilotis moussus, cordes d'amarrage,
//    tonneaux cerclés fer, lanterne chaude & barque amarrée) ;
// 3. Reconstruction HD des tours de guet (pierre taillée, meurtrières lumineuses, charpente bois, parapet, toit tuiles) ;
// 4. Reconstruction HD des palmiers luxuriants (troncs courbés annelés + palmes 3D découpées alpha-cutout + noix de coco) ;
// 5. Roche fractale sculptée + projection triplanaire + sable humide au ras de l'eau (finition Fable 5.2 conservée).

import * as THREE from '../vendor/three.module.js';

// ---------- Bruit de valeur 3D déterministe ----------
function h3(ix, iy, iz) {
  let n = (ix * 374761393 + iy * 668265263 + iz * 1274126177) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  n = n ^ (n >>> 16);
  return ((n >>> 0) % 100000) / 100000;
}

function vnoise3(x, y, z) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);
  const l = (a, b, t) => a + (b - a) * t;
  return l(
    l(l(h3(ix, iy, iz), h3(ix + 1, iy, iz), ux), l(h3(ix, iy + 1, iz), h3(ix + 1, iy + 1, iz), ux), uy),
    l(l(h3(ix, iy, iz + 1), h3(ix + 1, iy, iz + 1), ux), l(h3(ix, iy + 1, iz + 1), h3(ix + 1, iy + 1, iz + 1), ux), uy),
    uz
  );
}

function ridged(x, y, z) {
  let sum = 0;
  let amp = 0.5;
  let f = 1;
  for (let o = 0; o < 4; o++) {
    const n = 1 - Math.abs(vnoise3(x * f, y * f, z * f) * 2 - 1);
    sum += n * n * amp;
    amp *= 0.5;
    f *= 2.1;
  }
  return sum; // ~0..1
}

function hashDet(i, s = 1.0) {
  const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

// ============================================================================
// PARTIE 1 : RECONSTRUCTION ARCHITECTURE PIRATE & PALMIERS HD (ATLAS UNIQUE!)
// ============================================================================

// Coordonnées (col, rowCanvas) dans l'atlas 4×4 `IslandArchAtlas` 2048×2048
const ATLAS_TILES = {
  hutPlank:   [0, 0],
  stucco:     [1, 0],
  thatch:     [2, 0],
  dockWood:   [3, 0],
  pilingWood: [0, 1],
  shutter:    [1, 1],
  oakDoor:    [2, 1],
  darkWood:   [3, 1],
  stone:      [0, 2],
  darkStone:  [1, 2],
  terracotta: [2, 2],
  rope:       [3, 2],
  iron:       [0, 3],
  brass:      [1, 3],
  coconut:    [2, 3],
  crestWood:  [3, 3],
};

function remapGeoToAtlasTile(geo, tileKey) {
  const [col, rowCanvas] = ATLAS_TILES[tileKey] || [0, 0];
  const pad = 0.007; // Marge anti-bavure mipmap
  const uMin = col * 0.25 + pad;
  const uSpan = 0.25 - pad * 2;
  const vMin = (3 - rowCanvas) * 0.25 + pad;
  const vSpan = 0.25 - pad * 2;
  const uv = geo.getAttribute('uv');
  if (!uv) return geo;
  for (let i = 0; i < uv.count; i++) {
    const u = Math.max(0, Math.min(1, uv.getX(i)));
    const v = Math.max(0, Math.min(1, uv.getY(i)));
    uv.setXY(i, uMin + u * uSpan, vMin + v * vSpan);
  }
  uv.needsUpdate = true;
  return geo;
}

function createIslandArchMaterials() {
  const mk = (name, props = {}) => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0.0, ...props });
    m.name = name;
    return m;
  };
  return {
    atlas: mk('IslandArchAtlas', { roughness: 0.86 }),
    windowGlass: mk('IslandShuttersWindow', { roughness: 0.14, metalness: 0.12 }),
    lanternGlow: mk('LanternGlow', { roughness: 0.14, metalness: 0.10 }),
    palmTrunk: mk('PalmTrunkHD', { roughness: 0.92 }),
    palmLeaf: mk('PalmLeafHD', { roughness: 0.56, side: THREE.DoubleSide, alphaTest: 0.36 }),
  };
}

function addAtlasBox(parent, mats, tileKey, w, h, d, [x, y, z], rot = null) {
  const g = remapGeoToAtlasTile(new THREE.BoxGeometry(w, h, d), tileKey);
  const m = new THREE.Mesh(g, mats.atlas);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(m);
  return m;
}

function addRawBox(parent, mat, w, h, d, [x, y, z], rot = null) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(m);
  return m;
}

function addAtlasCyl(parent, mats, tileKey, rTop, rBot, h, segs, [x, y, z], rot = null) {
  const g = remapGeoToAtlasTile(new THREE.CylinderGeometry(rTop, rBot, h, segs, 1, false), tileKey);
  const m = new THREE.Mesh(g, mats.atlas);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(m);
  return m;
}

function addBeamBetween(parent, mats, tileKey, a, b, rA, rB = rA, segs = 6) {
  const va = new THREE.Vector3(a[0], a[1], a[2]);
  const vb = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = new THREE.Vector3().subVectors(vb, va);
  const len = dir.length();
  if (len < 0.001) return null;
  const mid = new THREE.Vector3().addVectors(va, vb).multiplyScalar(0.5);
  const g = remapGeoToAtlasTile(new THREE.CylinderGeometry(rB, rA, len, segs, 1), tileKey);
  const m = new THREE.Mesh(g, mats.atlas);
  m.position.copy(mid);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(m);
  return m;
}

// Tonneau pirate bombé en chêne avec 4 cercles de fer forgé (100 % dans IslandArchAtlas!)
function addPirateBarrel(parent, mats, x, y, z, scale = 1.0, tiltZ = 0) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  grp.rotation.z = tiltZ;
  grp.scale.setScalar(scale);

  const prof = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.29, 0.18),
    new THREE.Vector2(0.32, 0.36),
    new THREE.Vector2(0.29, 0.54),
    new THREE.Vector2(0.24, 0.72),
    new THREE.Vector2(0.01, 0.72),
  ];
  const bodyGeo = remapGeoToAtlasTile(new THREE.LatheGeometry(prof, 10), 'hutPlank');
  grp.add(new THREE.Mesh(bodyGeo, mats.atlas));

  for (const [hy, hr] of [[0.10, 0.272], [0.24, 0.312], [0.48, 0.312], [0.62, 0.272]]) {
    const hoopGeo = remapGeoToAtlasTile(new THREE.CylinderGeometry(hr, hr, 0.045, 10, 1, true), 'iron');
    const hoop = new THREE.Mesh(hoopGeo, mats.atlas);
    hoop.position.y = hy;
    grp.add(hoop);
  }
  parent.add(grp);
}

// Caisse de ravitaillement pirate cerclée bois
function addPirateCrate(parent, mats, x, y, z, s = 0.56, rotY = 0.25) {
  const grp = new THREE.Group();
  grp.position.set(x, y + s * 0.5, z);
  grp.rotation.y = rotY;
  addAtlasBox(grp, mats, 'hutPlank', s, s, s, [0, 0, 0]);
  const bt = s * 0.12;
  const out = s * 0.5 + 0.015;
  for (const sx of [-1, 1]) {
    addAtlasBox(grp, mats, 'darkWood', bt, s + 0.02, bt, [sx * (s * 0.46), 0, out]);
    addAtlasBox(grp, mats, 'darkWood', bt, s + 0.02, bt, [sx * (s * 0.46), 0, -out]);
  }
  addAtlasBox(grp, mats, 'darkWood', s + 0.04, bt, s + 0.04, [0, s * 0.46, 0]);
  addAtlasBox(grp, mats, 'darkWood', s + 0.04, bt, s + 0.04, [0, -s * 0.46, 0]);
  parent.add(grp);
}

// Cordage marin enroulé en spires réalistes
function addRopeCoil(parent, mats, x, y, z, radius = 0.16, tube = 0.026, turns = 3, vertical = true) {
  for (let i = 0; i < turns; i++) {
    const r = vertical ? radius : radius - i * tube * 1.75;
    if (r <= tube) break;
    const torGeo = remapGeoToAtlasTile(new THREE.TorusGeometry(r, tube, 5, 12), 'rope');
    const tor = new THREE.Mesh(torGeo, mats.atlas);
    tor.rotation.x = Math.PI * 0.5;
    tor.position.set(x, y + (vertical ? i * tube * 1.85 : tube), z);
    parent.add(tor);
  }
}

// Lanterne en fer forgé & verre chaud ambré + ancre halo optionnelle
function addHangingLantern(parent, mats, x, y, z, scale = 1.0, withHalo = true) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  grp.scale.setScalar(scale);

  addAtlasCyl(grp, mats, 'iron', 0.02, 0.02, 0.18, 5, [0, 0.27, 0]);
  addAtlasCyl(grp, mats, 'brass', 0.04, 0.20, 0.14, 7, [0, 0.14, 0]);
  addAtlasCyl(grp, mats, 'brass', 0.17, 0.12, 0.08, 7, [0, -0.22, 0]);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.11, 0.28, 7), mats.lanternGlow);
  glass.position.set(0, -0.04, 0);
  grp.add(glass);

  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + Math.PI / 4;
    addAtlasCyl(grp, mats, 'iron', 0.015, 0.015, 0.30, 4, [Math.cos(a) * 0.145, -0.04, Math.sin(a) * 0.145]);
  }
  if (withHalo) {
    const anchor = new THREE.Object3D();
    anchor.name = 'IslandLanternAnchor';
    anchor.position.set(0, -0.04, 0);
    grp.add(anchor);
  }
  parent.add(grp);
}

// Fenêtre sculptée avec cadre bois, appui saillant, vitres dorées éclairées & volets persiennes ouverts!
function addShutteredWindow(parent, mats, [x, y, z], rotY, w = 0.62, h = 0.72, withShutters = true) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  grp.rotation.y = rotY;

  addRawBox(grp, mats.windowGlass, w, h, 0.06, [0, 0, 0.02]);

  const ft = 0.07;
  addAtlasBox(grp, mats, 'darkWood', w + ft * 2.2, ft, 0.12, [0, h * 0.5 + ft * 0.4, 0.04]);
  addAtlasBox(grp, mats, 'darkWood', w + ft * 2.8, ft * 1.15, 0.19, [0, -h * 0.5 - ft * 0.45, 0.07]);
  addAtlasBox(grp, mats, 'darkWood', ft, h, 0.11, [-w * 0.5 - ft * 0.4, 0, 0.04]);
  addAtlasBox(grp, mats, 'darkWood', ft, h, 0.11, [w * 0.5 + ft * 0.4, 0, 0.04]);

  if (withShutters) {
    const sw = w * 0.42;
    for (const side of [-1, 1]) {
      const shGeo = remapGeoToAtlasTile(new THREE.BoxGeometry(sw, h + 0.02, 0.05), 'shutter');
      const sh = new THREE.Mesh(shGeo, mats.atlas);
      sh.position.set(side * (w * 0.5 + ft * 0.8 + sw * 0.44), 0, 0.065);
      sh.rotation.y = -side * 0.22;
      grp.add(sh);
    }
  }
  parent.add(grp);
}

// Mur pignon triangulaire (sous le toit 2 pentes) mappé proprement sur une tuile de l'atlas
function addTriangularGable(parent, mats, tileKey, width, height, thickness, [x, y, z]) {
  const shape = new THREE.Shape();
  shape.moveTo(-width * 0.5, 0);
  shape.lineTo(width * 0.5, 0);
  shape.lineTo(0, height);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  geo.translate(0, 0, -thickness * 0.5);
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) + width * 0.5) / Math.max(0.01, width), uv.getY(i) / Math.max(0.01, height));
  }
  uv.needsUpdate = true;
  remapGeoToAtlasTile(geo, tileKey);
  const m = new THREE.Mesh(geo, mats.atlas);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

// ----------------------------------------------------------------------------
// 1. CABANE / TAVERNE PIRATE HD SUR PILOTIS (Zéro cube blanc, zéro carré rouge!)
// ----------------------------------------------------------------------------
function buildPirateHutHD(grp, mats, isNorth = false) {
  while (grp.children.length > 0) {
    const ch = grp.children[0];
    grp.remove(ch);
    ch.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  }

  const wallTile = isNorth ? 'stucco' : 'hutPlank';
  const gableTile = isNorth ? 'hutPlank' : 'stucco';

  // A. Pilotis marins plantés profondément dans le sable (y = -1.55 -> +0.84) + contreventements
  for (const px of [-1.52, 0.0, 1.52]) {
    for (const pz of [-1.78, -0.15, 1.38]) {
      addAtlasCyl(grp, mats, 'pilingWood', 0.115, 0.135, 2.40, 7, [px, -0.36, pz]);
    }
  }
  for (const px of [-1.52, 1.52]) {
    addAtlasBox(grp, mats, 'darkWood', 0.16, 0.18, 3.45, [px, 0.72, -0.20]);
    addBeamBetween(grp, mats, 'darkWood', [px, -0.25, -1.75], [px, 0.68, -0.18], 0.06, 0.06, 5);
  }
  addBeamBetween(grp, mats, 'darkWood', [-1.48, -0.22, -1.78], [0.0, 0.68, -1.78], 0.06, 0.06, 5);
  addBeamBetween(grp, mats, 'darkWood', [1.48, -0.22, -1.78], [0.0, 0.68, -1.78], 0.06, 0.06, 5);
  addRopeCoil(grp, mats, -1.52, 0.44, -1.78, 0.145, 0.022, 3, true);
  addRopeCoil(grp, mats, 1.52, 0.44, -1.78, 0.145, 0.022, 3, true);

  // B. Plancher de véranda en vraies planches individuelles texturées + escalier de 3 marches
  const plankCount = 11;
  for (let i = 0; i < plankCount; i++) {
    const pz = 1.40 - i * 0.33;
    const yVar = Math.sin(i * 2.3) * 0.012;
    const wVar = 3.52 + Math.cos(i * 1.9) * 0.08;
    addAtlasBox(grp, mats, 'dockWood', wVar, 0.11, 0.28, [0, 0.85 + yVar, pz]);
  }
  for (let s = 0; s < 3; s++) {
    addAtlasBox(grp, mats, 'dockWood', 1.16, 0.09, 0.26, [0, 0.62 - s * 0.24, -2.06 - s * 0.24]);
  }
  addBeamBetween(grp, mats, 'darkWood', [-0.56, 0.80, -1.88], [-0.56, -0.10, -2.68], 0.065, 0.065, 5);
  addBeamBetween(grp, mats, 'darkWood', [0.56, 0.80, -1.88], [0.56, -0.10, -2.68], 0.065, 0.065, 5);

  // C. Corps de cabane en bois vieilli / crépi ocre + colombages épais + pignons triangulaires
  addAtlasBox(grp, mats, wallTile, 2.86, 2.18, 2.36, [0, 1.99, 0.22]);
  addAtlasBox(grp, mats, 'darkWood', 2.94, 0.24, 2.44, [0, 1.01, 0.22]);
  addTriangularGable(grp, mats, gableTile, 2.86, 1.14, 0.18, [0, 3.06, -0.88]);
  addTriangularGable(grp, mats, gableTile, 2.86, 1.14, 0.18, [0, 3.06, 1.32]);
  // Blason pirate bois & ancre d'or centré proprement sur le pignon avant!
  addAtlasBox(grp, mats, 'crestWood', 0.56, 0.56, 0.07, [0, 3.48, -0.99]);

  for (const cx of [-1.42, 1.42]) {
    for (const cz of [-0.95, 1.38]) {
      addAtlasBox(grp, mats, 'darkWood', 0.21, 2.26, 0.21, [cx, 2.00, cz]);
    }
    addAtlasBox(grp, mats, 'darkWood', 0.16, 0.16, 2.46, [cx, 3.05, 0.22]);
    addBeamBetween(grp, mats, 'darkWood', [cx, 1.05, -0.88], [cx, 2.98, -0.25], 0.065, 0.065, 5);
    addBeamBetween(grp, mats, 'darkWood', [cx, 1.05, 1.32], [cx, 2.98, 0.72], 0.065, 0.065, 5);
  }
  addAtlasBox(grp, mats, 'darkWood', 2.96, 0.16, 0.18, [0, 3.05, -0.94]);
  addAtlasBox(grp, mats, 'darkWood', 2.96, 0.16, 0.18, [0, 3.05, 1.38]);

  // D. Porte en chêne ferré + cadre chêne sombre
  addAtlasBox(grp, mats, 'oakDoor', 0.80, 1.62, 0.09, [0, 1.72, -0.97]);
  addAtlasBox(grp, mats, 'darkWood', 0.98, 0.12, 0.16, [0, 2.57, -0.98]);
  addAtlasBox(grp, mats, 'darkWood', 0.10, 1.66, 0.14, [-0.44, 1.74, -0.98]);
  addAtlasBox(grp, mats, 'darkWood', 0.10, 1.66, 0.14, [0.44, 1.74, -0.98]);

  // E. 4 fenêtres à vitres dorées lumineuses & volets persiennes turquoise!
  addShutteredWindow(grp, mats, [-0.90, 2.02, -0.97], Math.PI, 0.50, 0.62, true);
  addShutteredWindow(grp, mats, [0.90, 2.02, -0.97], Math.PI, 0.50, 0.62, true);
  addShutteredWindow(grp, mats, [1.44, 2.02, 0.22], Math.PI * 0.5, 0.58, 0.62, true);
  addShutteredWindow(grp, mats, [-1.44, 2.02, 0.22], -Math.PI * 0.5, 0.58, 0.62, true);

  // F. Porche avant : poteaux, aisseliers & rambardes bois à balustres
  for (const cx of [-1.52, 1.52]) {
    addAtlasBox(grp, mats, 'darkWood', 0.16, 2.18, 0.16, [cx, 1.98, -1.82]);
    addBeamBetween(grp, mats, 'darkWood', [cx, 2.45, -1.82], [cx * 0.72, 2.98, -1.82], 0.055, 0.055, 5);
    addBeamBetween(grp, mats, 'darkWood', [cx, 2.45, -1.82], [cx, 2.98, -1.18], 0.055, 0.055, 5);
  }
  addAtlasBox(grp, mats, 'darkWood', 3.24, 0.15, 0.15, [0, 3.04, -1.82]);
  for (const sx of [-1, 1]) {
    addAtlasBox(grp, mats, 'darkWood', 0.94, 0.09, 0.09, [sx * 1.06, 1.50, -1.82]);
    addAtlasBox(grp, mats, 'darkWood', 0.94, 0.06, 0.07, [sx * 1.06, 1.04, -1.82]);
    for (let b = 0; b < 3; b++) {
      addAtlasBox(grp, mats, 'darkWood', 0.055, 0.46, 0.055, [sx * (0.72 + b * 0.30), 1.27, -1.82]);
    }
    addAtlasBox(grp, mats, 'darkWood', 0.09, 0.09, 0.88, [sx * 1.52, 1.50, -1.38]);
    for (let b = 0; b < 2; b++) {
      addAtlasBox(grp, mats, 'darkWood', 0.055, 0.46, 0.055, [sx * 1.52, 1.27, -1.22 - b * 0.32]);
    }
  }

  // G. Toit épais en vrai chaume tressé débordant + poutres apparentes + faîtage croisé + cheminée pierre!
  const roofLen = 4.35;
  const slopeAngle = 0.56;
  addAtlasBox(grp, mats, 'thatch', 2.48, 0.28, roofLen, [-1.02, 3.55, -0.18], [0, 0, slopeAngle]);
  addAtlasBox(grp, mats, 'thatch', 2.48, 0.28, roofLen, [1.02, 3.55, -0.18], [0, 0, -slopeAngle]);
  for (let ri = 0; ri < 6; ri++) {
    const rz = -2.02 + ri * 0.74;
    addBeamBetween(grp, mats, 'darkWood', [0, 4.02, rz], [-2.02, 2.86, rz], 0.065, 0.055, 5);
    addBeamBetween(grp, mats, 'darkWood', [0, 4.02, rz], [2.02, 2.86, rz], 0.065, 0.055, 5);
  }
  addAtlasBox(grp, mats, 'darkWood', 0.24, 0.24, roofLen + 0.30, [0, 4.18, -0.18]);
  for (const ez of [-2.28, 1.92]) {
    addBeamBetween(grp, mats, 'darkWood', [-0.42, 3.92, ez], [0.28, 4.62, ez], 0.055, 0.04, 5);
    addBeamBetween(grp, mats, 'darkWood', [0.42, 3.92, ez], [-0.28, 4.62, ez], 0.055, 0.04, 5);
  }
  addAtlasBox(grp, mats, 'stone', 0.52, 1.15, 0.52, [0.85, 4.08, 0.85]);
  addAtlasBox(grp, mats, 'darkStone', 0.62, 0.14, 0.62, [0.85, 4.68, 0.85]);

  // H. Accessoires pirates vivants sur la véranda
  addPirateBarrel(grp, mats, -1.08, 0.90, -1.36, 0.80);
  addPirateCrate(grp, mats, 1.06, 0.90, -1.36, 0.52, 0.32);
  addRopeCoil(grp, mats, -0.68, 0.90, -1.55, 0.18, 0.022, 3, false);
  addHangingLantern(grp, mats, 0.58, 2.58, -1.80, 0.78, !isNorth);
}

// ----------------------------------------------------------------------------
// 2. PONTON MARIN HD EN VRAI BOIS VIEILLI + CORDES + TONNEAUX + BARQUE AMARRÉE!
// ----------------------------------------------------------------------------
function buildPirateDockHD(grp, mats, length = 5.0, width = 2.05) {
  while (grp.children.length > 0) {
    const ch = grp.children[0];
    grp.remove(ch);
    ch.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  }

  const deckY = 0.86;
  const nBays = Math.max(3, Math.round(length / 1.45));

  for (const side of [-1, 1]) {
    const sx = side * (width * 0.43);
    addAtlasBox(grp, mats, 'darkWood', 0.16, 0.18, length, [sx, deckY - 0.13, -length * 0.5]);

    for (let bi = 0; bi <= nBays; bi++) {
      const pz = -(bi / nBays) * length;
      const isBollard = bi === 0 || bi === nBays;
      const topY = deckY + (isBollard ? 0.54 : 0.22);
      const botY = -1.75;
      addAtlasCyl(grp, mats, 'pilingWood', 0.115, 0.14, topY - botY, 8, [sx, (topY + botY) * 0.5, pz]);
      if (isBollard) {
        addAtlasCyl(grp, mats, 'darkWood', 0.08, 0.12, 0.07, 8, [sx, topY + 0.03, pz]);
        addRopeCoil(grp, mats, sx, deckY + 0.08, pz, 0.155, 0.026, 4, true);
      }
      if (bi < nBays) {
        const nextZ = -((bi + 1) / nBays) * length;
        addBeamBetween(grp, mats, 'darkWood', [sx, 0.02, pz], [sx, deckY - 0.14, nextZ], 0.055, 0.055, 5);
      }
    }
  }
  for (let bi = 0; bi <= nBays; bi++) {
    const pz = -(bi / nBays) * length;
    addAtlasBox(grp, mats, 'darkWood', width * 0.92, 0.14, 0.14, [0, deckY - 0.16, pz]);
  }

  // Planches individuelles irrégulières en bois marin vieilli texturé
  const nPlanks = Math.max(10, Math.floor(length / 0.31));
  for (let pi = 0; pi < nPlanks; pi++) {
    const pz = -(0.16 + pi * (length - 0.26) / (nPlanks - 1));
    const yVar = Math.sin(pi * 2.3) * 0.015;
    const wVar = width * (0.96 + 0.08 * Math.cos(pi * 1.7));
    const rollVar = Math.sin(pi * 3.1) * 0.014;
    const xOff = Math.sin(pi * 1.3) * 0.04;
    addAtlasBox(grp, mats, 'dockWood', wVar, 0.085, 0.245, [xOff, deckY + yVar, pz], [0, 0, rollVar]);
  }

  // Cordage d'amarrage pendant entre les deux bollards du bord de mer
  for (let s = 0; s < 5; s++) {
    const u0 = s / 5, u1 = (s + 1) / 5;
    const x0 = -width * 0.43 + u0 * width * 0.86;
    const x1 = -width * 0.43 + u1 * width * 0.86;
    const y0 = deckY + 0.36 - Math.sin(u0 * Math.PI) * 0.22;
    const y1 = deckY + 0.36 - Math.sin(u1 * Math.PI) * 0.22;
    addBeamBetween(grp, mats, 'rope', [x0, y0, -length], [x1, y1, -length], 0.024, 0.024, 5);
  }

  // Tonneaux cerclés fer, caisse, cordage lové & potence lanterne
  addPirateBarrel(grp, mats, -width * 0.24, deckY + 0.04, -length * 0.30, 0.84);
  addPirateBarrel(grp, mats, -width * 0.14, deckY + 0.04, -length * 0.46, 0.72, 0.06);
  addPirateCrate(grp, mats, width * 0.22, deckY + 0.04, -length * 0.58, 0.54, 0.24);
  addRopeCoil(grp, mats, -width * 0.22, deckY + 0.04, -length * 0.74, 0.24, 0.024, 3, false);

  const lx = width * 0.43;
  const lz = -(length - 0.18);
  addAtlasCyl(grp, mats, 'darkWood', 0.068, 0.09, 2.30, 7, [lx, deckY + 1.15, lz]);
  addBeamBetween(grp, mats, 'darkWood', [lx, deckY + 2.15, lz], [lx - 0.62, deckY + 2.15, lz], 0.048, 0.038, 5);
  addBeamBetween(grp, mats, 'darkWood', [lx, deckY + 1.65, lz], [lx - 0.42, deckY + 2.12, lz], 0.038, 0.035, 5);
  addHangingLantern(grp, mats, lx - 0.54, deckY + 1.72, lz, 0.85, true);

  // Barque pirate en bois amarrée au ponton
  const boat = new THREE.Group();
  boat.position.set(-width * 0.5 - 1.02, 0.16, -length * 0.64);
  boat.rotation.y = 0.16;
  addAtlasBox(boat, mats, 'hutPlank', 0.92, 0.10, 1.55, [0, 0.0, 0]);
  for (const s of [-1, 1]) {
    addAtlasBox(boat, mats, 'hutPlank', 0.10, 0.42, 1.52, [s * 0.48, 0.20, 0], [0, 0, -s * 0.24]);
    addAtlasBox(boat, mats, 'darkWood', 0.11, 0.08, 1.58, [s * 0.52, 0.40, 0], [0, 0, -s * 0.12]);
  }
  addAtlasBox(boat, mats, 'hutPlank', 0.86, 0.40, 0.12, [0, 0.20, 0.76], [0.22, 0, 0]);
  addBeamBetween(boat, mats, 'hutPlank', [-0.46, 0.22, -0.74], [0, 0.34, -1.26], 0.14, 0.07, 5);
  addBeamBetween(boat, mats, 'hutPlank', [0.46, 0.22, -0.74], [0, 0.34, -1.26], 0.14, 0.07, 5);
  addAtlasBox(boat, mats, 'dockWood', 0.88, 0.06, 0.24, [0, 0.26, -0.18]);
  addAtlasBox(boat, mats, 'dockWood', 0.88, 0.06, 0.24, [0, 0.26, 0.34]);
  addBeamBetween(boat, mats, 'darkWood', [-0.20, 0.32, 0.65], [0.15, 0.36, -0.95], 0.028, 0.025, 5);
  addBeamBetween(boat, mats, 'darkWood', [0.22, 0.32, 0.62], [-0.10, 0.35, -0.92], 0.028, 0.025, 5);
  grp.add(boat);
  addBeamBetween(grp, mats, 'rope', [-width * 0.43, deckY + 0.24, -length], [-width * 0.5 - 0.82, 0.48, -length * 0.64 - 1.15], 0.022, 0.022, 5);
}

// ----------------------------------------------------------------------------
// 3. TOUR DE GUET PIRATE HD (Pierre taillée + meurtrières + galerie bois + toit tuiles!)
// ----------------------------------------------------------------------------
function buildPirateWatchtowerHD(grp, mats) {
  const keep = [];
  for (const ch of grp.children) {
    if ((ch.name || '').startsWith('Flag_')) keep.push(ch);
  }
  while (grp.children.length > 0) {
    const ch = grp.children[0];
    grp.remove(ch);
    if (!keep.includes(ch)) {
      ch.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    }
  }
  for (const k of keep) grp.add(k);

  // Socle bastionné octogonal en pierre taillée + contreforts + corniche à corbeaux
  addAtlasCyl(grp, mats, 'darkStone', 2.12, 2.38, 1.95, 8, [0, -0.58, 0]);
  addAtlasCyl(grp, mats, 'stone', 1.62, 1.98, 3.35, 8, [0, 1.95, 0]);
  addAtlasCyl(grp, mats, 'darkStone', 1.88, 1.68, 0.34, 8, [0, 3.66, 0]);

  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI * 0.5 + Math.PI * 0.25;
    addAtlasBox(grp, mats, 'darkStone', 0.46, 3.85, 0.46, [Math.cos(a) * 1.74, 1.55, Math.sin(a) * 1.74], [0, -a, 0]);
  }
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    addAtlasBox(grp, mats, 'darkStone', 0.24, 0.36, 0.42, [Math.cos(a) * 1.66, 3.55, Math.sin(a) * 1.66], [0, -a + Math.PI * 0.5, 0]);
  }

  for (const rotY of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5]) {
    addShutteredWindow(grp, mats, [Math.sin(rotY) * 1.68, 2.25, Math.cos(rotY) * 1.68], rotY, 0.42, 0.72, false);
  }
  addAtlasBox(grp, mats, 'oakDoor', 0.84, 1.48, 0.14, [0, 1.05, 1.88]);
  addAtlasBox(grp, mats, 'darkStone', 1.08, 0.22, 0.26, [0, 1.86, 1.90]);

  // Galerie de guet en encorbellement + parapet bois + poteaux + aisseliers
  const platY = 3.92;
  for (const s of [-1.25, 0, 1.25]) {
    addAtlasBox(grp, mats, 'darkWood', 3.72, 0.16, 0.16, [0, platY - 0.12, s]);
    addAtlasBox(grp, mats, 'darkWood', 0.16, 0.16, 3.72, [s, platY - 0.12, 0]);
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBeamBetween(grp, mats, 'darkWood', [sx * 1.12, 2.72, sz * 1.12], [sx * 1.62, platY - 0.08, sz * 1.62], 0.11, 0.10, 5);
    }
  }
  for (let pi = 0; pi < 9; pi++) {
    addAtlasBox(grp, mats, 'dockWood', 3.68, 0.12, 0.35, [0, platY, -1.60 + pi * 0.40]);
  }
  addAtlasBox(grp, mats, 'darkWood', 3.78, 0.20, 0.14, [0, platY - 0.02, 1.82]);
  addAtlasBox(grp, mats, 'darkWood', 3.78, 0.20, 0.14, [0, platY - 0.02, -1.82]);
  addAtlasBox(grp, mats, 'darkWood', 0.14, 0.20, 3.78, [1.82, platY - 0.02, 0]);
  addAtlasBox(grp, mats, 'darkWood', 0.14, 0.20, 3.78, [-1.82, platY - 0.02, 0]);

  for (const side of [-1.68, 1.68]) {
    addAtlasBox(grp, mats, 'hutPlank', 3.36, 0.68, 0.12, [0, platY + 0.42, side]);
    addAtlasBox(grp, mats, 'darkWood', 3.52, 0.11, 0.18, [0, platY + 0.80, side]);
    addAtlasBox(grp, mats, 'hutPlank', 0.12, 0.68, 3.36, [side, platY + 0.42, 0]);
    addAtlasBox(grp, mats, 'darkWood', 0.18, 0.11, 3.52, [side, platY + 0.80, 0]);
  }
  for (const sx of [-1.62, 1.62]) {
    for (const sz of [-1.62, 1.62]) {
      addAtlasBox(grp, mats, 'darkWood', 0.24, 2.48, 0.24, [sx, platY + 1.24, sz]);
      addBeamBetween(grp, mats, 'darkWood', [sx, platY + 1.82, sz], [sx * 0.62, platY + 2.38, sz], 0.075, 0.07, 5);
      addBeamBetween(grp, mats, 'darkWood', [sx, platY + 1.82, sz], [sx, platY + 2.38, sz * 0.62], 0.075, 0.07, 5);
    }
  }
  for (const side of [-1.62, 1.62]) {
    addAtlasBox(grp, mats, 'darkWood', 3.56, 0.20, 0.18, [0, platY + 2.38, side]);
    addAtlasBox(grp, mats, 'darkWood', 0.18, 0.20, 3.56, [side, platY + 2.38, 0]);
  }

  addPirateBarrel(grp, mats, -1.02, platY + 0.06, -1.02, 0.78);
  addPirateCrate(grp, mats, 1.02, platY + 0.06, 1.02, 0.54, 0.35);
  addHangingLantern(grp, mats, 1.48, platY + 1.55, -1.48, 0.92, true);

  // Toit pyramidal évasé en tuiles terre cuite + 4 arêtiers bois + mât du pavillon pirate
  const roofProf = [
    new THREE.Vector2(2.88, 6.18),
    new THREE.Vector2(2.15, 6.72),
    new THREE.Vector2(1.18, 7.48),
    new THREE.Vector2(0.18, 8.26),
  ];
  const roofGeo = new THREE.LatheGeometry(roofProf, 4);
  roofGeo.rotateY(Math.PI * 0.25);
  remapGeoToAtlasTile(roofGeo, 'terracotta');
  grp.add(new THREE.Mesh(roofGeo, mats.atlas));

  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI * 0.5 + Math.PI * 0.25;
    addBeamBetween(grp, mats, 'darkWood', [Math.cos(a) * 2.86, 6.20, Math.sin(a) * 2.86], [0, 8.28, 0], 0.075, 0.055, 5);
  }
  addAtlasCyl(grp, mats, 'brass', 0.22, 0.32, 0.24, 8, [0, 8.32, 0]);
  addAtlasCyl(grp, mats, 'darkWood', 0.06, 0.10, 3.45, 7, [0, 9.95, 0]);
  addAtlasCyl(grp, mats, 'brass', 0.11, 0.11, 0.16, 7, [0, 11.68, 0]);
}

// ----------------------------------------------------------------------------
// 4. PALMIERS LUXURIANTS NATURELS (Tronc courbé annelé planté profond + Palmes 3D alpha + Cocos!)
// ----------------------------------------------------------------------------
const PALM_SPOTS_BY_FILE = {
  'island_tropical.glb': [
    [-6.8, 1.05, 6.2, 1.28], [7.6, 1.05, 5.2, 1.24], [-5.2, 0.95, 7.8, 1.32],
    [2.8, 1.15, -7.2, 1.26], [-8.4, 1.05, -2.0, 1.20], [3.8, 0.95, 7.8, 1.24],
    [8.6, 1.05, -2.4, 1.16], [-1.4, 1.15, -8.2, 1.26], [-5.2, 1.10, -6.2, 1.20],
    [6.4, 0.95, 7.0, 1.18], [-8.2, 1.05, 0.8, 1.22], [8.6, 1.00, 1.2, 1.16],
    [-3.6, 3.80, 2.6, 1.00], [-1.8, 4.40, -3.8, 0.96], [2.4, 4.20, -2.2, 0.94],
    [-0.4, 3.00, 3.6, 1.06], [-4.8, 5.00, 1.2, 0.90], [0.8, 0.95, 8.8, 1.18],
  ],
  'island_reef.glb': [
    [-4.2, 7.2, -0.5, 1.18], [-6.8, 1.2, -2.2, 1.15], [-0.5, 7.1, -0.4, 0.96],
    [6.8, 1.3, -2.6, 1.10], [-7.2, 2.8, 1.6, 0.92],
  ],
  'island_lighthouse.glb': [
    [-6.0, 0.9, 4.6, 1.18], [6.2, 1.0, 3.4, 1.08], [-2.4, 0.85, 7.0, 1.22],
    [5.0, 1.1, -4.6, 1.12], [-7.2, 1.0, -1.5, 1.02], [2.0, 0.95, -6.4, 1.15],
  ],
  'island_volcano.glb': [
    [-6.2, 0.9, 5.2, 1.05], [6.4, 1.0, -4.0, 0.98], [2.8, 0.85, 7.2, 1.08],
    [-7.2, 0.9, 1.6, 0.94], [7.0, 0.9, 3.6, 0.92],
  ],
  'fort_coastal.glb': [
    [-6.8, 2.5, 2.8, 0.92], [6.4, 2.3, 2.6, 0.86],
    [-6.0, 2.4, -3.8, 0.88], [5.8, 2.2, -3.6, 0.80],
  ],
};

function buildCurvedPalmTrunkGeo(baseX, baseY, baseZ, scale, leanAng, seed) {
  const height = (4.8 + hashDet(seed, 1.7) * 1.4) * scale;
  const leanDist = (1.15 + hashDet(seed, 3.3) * 0.72) * scale;
  const dx = Math.cos(leanAng);
  const dz = Math.sin(leanAng);

  const rings = 11;
  const segs = 7;
  const cols = segs + 1;
  const pos = [];
  const uvs = [];
  const idx = [];

  // Racine plantée profondément (-1.85) pour que JAMAIS aucun tronc ne flotte sur une falaise en pente!
  const rootSink = 1.85;
  const spine = [];
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const tVis = Math.max(0, (t * (height + rootSink) - rootSink) / height);
    const bend = Math.pow(tVis, 1.35) * leanDist + Math.sin(tVis * Math.PI) * 0.22 * scale;
    const y = baseY - rootSink + t * (height + rootSink);
    const x = baseX + dx * bend;
    const z = baseZ + dz * bend;
    const rootFlare = t < 0.22 ? (1 - t / 0.22) * 0.10 * scale : 0;
    const ringBump = 1.0 + 0.045 * Math.sin(i * Math.PI);
    const rad = ((0.24 - tVis * 0.125) * scale + rootFlare) * ringBump;
    spine.push({ x, y, z, rad, t });
  }

  const T = new THREE.Vector3();
  const R = new THREE.Vector3();
  const B = new THREE.Vector3();
  const refUp = new THREE.Vector3(1, 0, 0);

  for (let i = 0; i <= rings; i++) {
    const a = spine[Math.max(0, i - 1)];
    const b = spine[Math.min(rings, i + 1)];
    T.set(b.x - a.x, b.y - a.y, b.z - a.z).normalize();
    R.copy(refUp).addScaledVector(T, -refUp.dot(T));
    if (R.lengthSq() < 1e-4) R.set(0, 0, 1).addScaledVector(T, -T.z);
    R.normalize();
    B.crossVectors(T, R).normalize();

    const p = spine[i];
    for (let j = 0; j < cols; j++) {
      const ang = (j / segs) * Math.PI * 2;
      const cs = Math.cos(ang);
      const sn = Math.sin(ang);
      pos.push(
        p.x + (R.x * cs + B.x * sn) * p.rad,
        p.y + (R.y * cs + B.y * sn) * p.rad,
        p.z + (R.z * cs + B.z * sn) * p.rad
      );
      uvs.push(j / segs, p.t * 2.4);
    }
  }

  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * cols + j;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const top = spine[rings];
  return { geo: g, crownPos: new THREE.Vector3(top.x, top.y, top.z) };
}

function buildPalmFrondRibbonGeo(crown, yaw, length, width, archLift, droop, roll) {
  const segsU = 4;
  const pos = [];
  const uvs = [];
  const idx = [];

  const fwd = new THREE.Vector3(Math.cos(yaw), 0, Math.sin(yaw));
  const side = new THREE.Vector3(-Math.sin(yaw), 0, Math.cos(yaw));
  const up = new THREE.Vector3(0, 1, 0);

  const cosR = Math.cos(roll);
  const sinR = Math.sin(roll);
  const sideR = new THREE.Vector3().copy(side).multiplyScalar(cosR).addScaledVector(up, sinR);
  const upR = new THREE.Vector3().copy(up).multiplyScalar(cosR).addScaledVector(side, -sinR);

  for (let i = 0; i <= segsU; i++) {
    const u = i / segsU;
    const dist = u * length;
    const yOff = Math.sin(u * Math.PI * 0.78) * archLift - Math.pow(u, 2.05) * droop;
    const cx = crown.x + fwd.x * dist;
    const cy = crown.y + yOff;
    const cz = crown.z + fwd.z * dist;

    const hw = width * 0.5;
    const vFold = hw * 0.24 * Math.sin(u * Math.PI * 0.9 + 0.15);

    pos.push(
      cx - sideR.x * hw - upR.x * vFold,
      cy - sideR.y * hw - upR.y * vFold,
      cz - sideR.z * hw - upR.z * vFold
    );
    uvs.push(u, 0.0);

    pos.push(
      cx + upR.x * vFold * 0.35,
      cy + upR.y * vFold * 0.35,
      cz + upR.z * vFold * 0.35
    );
    uvs.push(u, 0.5);

    pos.push(
      cx + sideR.x * hw - upR.x * vFold,
      cy + sideR.y * hw - upR.y * vFold,
      cz + sideR.z * hw - upR.z * vFold
    );
    uvs.push(u, 1.0);
  }

  for (let i = 0; i < segsU; i++) {
    const r0 = i * 3;
    const r1 = (i + 1) * 3;
    idx.push(r0, r1, r0 + 1, r0 + 1, r1, r1 + 1);
    idx.push(r0 + 1, r1 + 1, r0 + 2, r0 + 2, r1 + 1, r1 + 2);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function buildIslandPalmsHD(root, file, mats) {
  const spots = PALM_SPOTS_BY_FILE[file];
  if (!spots || spots.length === 0) return;

  const toRemove = [];
  root.traverse((o) => {
    if (o.isMesh && (o.name === 'PalmTrunks' || o.name === 'PalmFronds' || o.name === 'PalmCoconuts')) {
      toRemove.push(o);
    }
  });
  for (const old of toRemove) {
    if (old.parent) old.parent.remove(old);
    if (old.geometry) old.geometry.dispose();
  }

  const palmGroup = new THREE.Group();
  palmGroup.name = 'PalmsHD_Group';

  for (let pi = 0; pi < spots.length; pi++) {
    const [px, py, pz, sc] = spots[pi];
    const leanAng = Math.atan2(pz, px) + 0.38 * Math.sin(pi * 1.9);

    const { geo: trunkGeo, crownPos } = buildCurvedPalmTrunkGeo(px, py, pz, sc, leanAng, pi + 1);
    const trunkMesh = new THREE.Mesh(trunkGeo, mats.palmTrunk);
    trunkMesh.name = `PalmTrunkHD_${pi}`;
    palmGroup.add(trunkMesh);

    // 9 palmes luxuriantes optimisées (6 grandes extérieures + 3 hautes au soleil -> 42 % moins d'overdraw!)
    const outerCount = 6;
    const baseYaw = hashDet(pi, 4.1) * Math.PI * 2;
    for (let fi = 0; fi < outerCount; fi++) {
      const yaw = baseYaw + (fi / outerCount) * Math.PI * 2 + (hashDet(pi * 13 + fi, 2.2) - 0.5) * 0.28;
      const len = (2.95 + hashDet(pi * 11 + fi, 5.7) * 0.65) * sc;
      const wid = (1.52 + hashDet(pi * 7 + fi, 3.1) * 0.22) * sc;
      const lift = (0.80 + hashDet(pi * 5 + fi, 8.3) * 0.28) * sc;
      const droop = (1.58 + hashDet(pi * 9 + fi, 6.1) * 0.45) * sc;
      const roll = (hashDet(pi * 3 + fi, 9.4) - 0.5) * 0.30;
      const fm = new THREE.Mesh(buildPalmFrondRibbonGeo(crownPos, yaw, len, wid, lift, droop, roll), mats.palmLeaf);
      fm.name = `PalmLeafHD_O_${pi}_${fi}`;
      palmGroup.add(fm);
    }

    const innerCount = 3;
    for (let fi = 0; fi < innerCount; fi++) {
      const yaw = baseYaw + 0.52 + (fi / innerCount) * Math.PI * 2 + (hashDet(pi * 17 + fi, 1.4) - 0.5) * 0.32;
      const len = (2.10 + hashDet(pi * 19 + fi, 4.9) * 0.45) * sc;
      const wid = (1.28 + hashDet(pi * 13 + fi, 7.1) * 0.18) * sc;
      const lift = (1.42 + hashDet(pi * 7 + fi, 2.7) * 0.28) * sc;
      const droop = (0.68 + hashDet(pi * 11 + fi, 8.9) * 0.22) * sc;
      const roll = (hashDet(pi * 5 + fi, 3.8) - 0.5) * 0.22;
      const fm = new THREE.Mesh(buildPalmFrondRibbonGeo(crownPos, yaw, len, wid, lift, droop, roll), mats.palmLeaf);
      fm.name = `PalmLeafHD_I_${pi}_${fi}`;
      palmGroup.add(fm);
    }

    // Grappe de 4 noix de coco mappée sur IslandArchAtlas (0 draw call supplémentaire!)
    for (let ci = 0; ci < 4; ci++) {
      const ca = baseYaw + (ci / 4) * Math.PI * 2 + 0.3;
      const cg = remapGeoToAtlasTile(new THREE.SphereGeometry(0.165 * sc, 6, 5), 'coconut');
      cg.scale(0.88, 1.12, 0.88);
      const cm = new THREE.Mesh(cg, mats.atlas);
      cm.position.set(
        crownPos.x + Math.cos(ca) * 0.20 * sc,
        crownPos.y - 0.22 * sc - (ci % 2) * 0.08 * sc,
        crownPos.z + Math.sin(ca) * 0.20 * sc
      );
      palmGroup.add(cm);
    }
  }

  root.add(palmGroup);
}

function upgradeLighthouseCottageWindows(root, mats) {
  root.traverse((o) => {
    if (o.isMesh && o.name === 'LighthouseCottageWin') {
      o.material = mats.windowGlass;
    }
  });
}

// Point d'entrée de reconstruction architecturale HD (à appeler AVANT optimizeGlbScene & applyTexturesToGlb!)
export function rebuildIslandArchitecture(root, file) {
  if (!(file.startsWith('island_') || file === 'fort_coastal.glb')) return;
  const mats = createIslandArchMaterials();

  const huts = [];
  const docks = [];
  const towers = [];

  root.traverse((o) => {
    const n = o.name || '';
    if (n === 'PirateHutSouth' || n === 'PirateHutNorth') huts.push(o);
    else if (n === 'TropicalDock' || n === 'ReefSmugglerDock' || n === 'LighthouseDock' || n === 'FortDock') docks.push(o);
    else if (n === 'TropicalWatchtower' || n === 'ReefWatchtower') towers.push(o);
  });

  for (const h of huts) {
    buildPirateHutHD(h, mats, h.name === 'PirateHutNorth');
  }
  for (const d of docks) {
    const dims =
      d.name === 'TropicalDock' ? [5.0, 2.15]
      : d.name === 'LighthouseDock' ? [4.2, 1.95]
      : d.name === 'FortDock' ? [4.0, 1.95]
      : [3.8, 1.90];
    buildPirateDockHD(d, mats, dims[0], dims[1]);
  }
  for (const t of towers) {
    buildPirateWatchtowerHD(t, mats);
  }
  if (file === 'island_lighthouse.glb') {
    upgradeLighthouseCottageWindows(root, mats);
  }
  buildIslandPalmsHD(root, file, mats);
}

// ============================================================================
// PARTIE 2 : FINITION ROCHE SCULPTÉE TRIPLANAIRE & SABLE HUMIDE (FABLE 5.2)
// ============================================================================

function weldAndSubdivide(geo, levels) {
  const src = geo.index ? geo.toNonIndexed() : geo;
  const pos = src.getAttribute('position');
  const uv = src.getAttribute('uv');
  const map = new Map();
  let verts = [];
  let uvs = [];
  let tris = [];
  const key = (x, y, z) => `${Math.round(x * 500)}|${Math.round(y * 500)}|${Math.round(z * 500)}`;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const k = key(x, y, z);
    let id = map.get(k);
    if (id === undefined) {
      id = verts.length / 3;
      map.set(k, id);
      verts.push(x, y, z);
      uvs.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
    }
    tris.push(id);
  }
  for (let lv = 0; lv < levels; lv++) {
    const mid = new Map();
    const next = [];
    const midpoint = (a, b) => {
      const k = a < b ? a * 1e7 + b : b * 1e7 + a;
      let id = mid.get(k);
      if (id === undefined) {
        id = verts.length / 3;
        mid.set(k, id);
        verts.push((verts[a * 3] + verts[b * 3]) / 2, (verts[a * 3 + 1] + verts[b * 3 + 1]) / 2, (verts[a * 3 + 2] + verts[b * 3 + 2]) / 2);
        uvs.push((uvs[a * 2] + uvs[b * 2]) / 2, (uvs[a * 2 + 1] + uvs[b * 2 + 1]) / 2);
      }
      return id;
    };
    for (let t = 0; t < tris.length; t += 3) {
      const a = tris[t];
      const b = tris[t + 1];
      const c = tris[t + 2];
      if (a === b || b === c || a === c) continue;
      const ab = midpoint(a, b);
      const bc = midpoint(b, c);
      const ca = midpoint(c, a);
      next.push(a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca);
    }
    tris = next;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  out.setIndex(tris);
  out.computeVertexNormals();
  return out;
}

function sculptRock(mesh, seed, maxTris = 40000) {
  const g0 = mesh.geometry;
  const triCount = (g0.index ? g0.index.count : g0.getAttribute('position').count) / 3;
  if (triCount < 8) return;
  const levels = triCount * 16 <= maxTris ? 2 : triCount * 4 <= maxTris * 1.35 ? 1 : 0;
  const g = weldAndSubdivide(g0, levels);
  const pos = g.getAttribute('position');
  const nrm = g.getAttribute('normal');
  g.computeBoundingBox();
  const bb = g.boundingBox;
  const height = Math.max(1, bb.max.y - Math.max(0, bb.min.y));
  const sx = seed * 13.7;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    let nx = nrm.getX(i);
    let ny = nrm.getY(i);
    let nz = nrm.getZ(i);
    const hl = Math.hypot(nx, nz) || 1;
    const dxh = nx / hl;
    const dzh = nz / hl;
    const base = Math.min(1, Math.max(0, (y - 0.15) / 1.6));
    const top = 1 - Math.min(1, Math.max(0, (y - (bb.max.y - height * 0.22)) / (height * 0.22))) * 0.55;
    const big = Math.max(0, ridged(x * 0.16 + sx, y * 0.11, z * 0.16 - sx) - 0.18);
    const med = Math.max(0, ridged(x * 0.47 - sx, y * 0.36 + 3.1, z * 0.47 + sx) - 0.22);
    const fine = vnoise3(x * 1.7, y * 1.7, z * 1.7) - 0.5;
    const strata = (Math.sin(y * 2.6 + big * 5.0 + vnoise3(x * 0.2, 0, z * 0.2) * 6.0) > 0.35 ? 1 : 0) * 0.20;
    const amp = (big * 1.55 + med * 0.62 + (fine + 0.5) * 0.14 + strata) * base * top * Math.min(1.25, 0.55 + height * 0.06);
    pos.setXYZ(i, x + dxh * amp * (1 - ny * ny * 0.6) + nx * amp * 0.25, y + Math.max(0, ny) * amp * 0.30, z + dzh * amp * (1 - ny * ny * 0.6) + nz * amp * 0.25);
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  g.computeBoundingSphere();
  mesh.geometry = g;
  g0.dispose();
}

const ROCK_COMMON = `
  float f52Hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float f52Noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(f52Hash(i), f52Hash(i + vec3(1,0,0)), f.x), mix(f52Hash(i + vec3(0,1,0)), f52Hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(f52Hash(i + vec3(0,0,1)), f52Hash(i + vec3(1,0,1)), f.x), mix(f52Hash(i + vec3(0,1,1)), f52Hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float f52Fbm(vec3 p) {
    return f52Noise(p) * 0.55 + f52Noise(p * 2.13 + 7.1) * 0.28 + f52Noise(p * 4.7 - 3.3) * 0.17;
  }
`;

function patchRockMaterial(mat, { lush = 1.0, volcano = false } = {}) {
  if (mat.userData._f52Rock) return;
  mat.userData._f52Rock = true;
  mat.normalScale = new THREE.Vector2(0.55, 0.55);
  mat.roughness = 0.95;
  mat.aoMapIntensity = 0.35;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uF52Lush = { value: lush };
    shader.uniforms.uF52Volcano = { value: volcano ? 1.0 : 0.0 };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vF52Pos;\nvarying vec3 vF52Nrm;')
      .replace(
        '#include <fog_vertex>',
        `#include <fog_vertex>
         vF52Pos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vF52Nrm = normalize(mat3(modelMatrix) * objectNormal);`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vF52Pos;
         varying vec3 vF52Nrm;
         uniform float uF52Lush;
         uniform float uF52Volcano;
         ${ROCK_COMMON}`
      )
      .replace(
        '#include <map_fragment>',
        `
        {
          vec3 nW = normalize(vF52Nrm);
          vec3 bw = pow(abs(nW), vec3(5.0));
          bw /= (bw.x + bw.y + bw.z + 1e-4);
          vec3 q = vF52Pos;
          #ifdef USE_MAP
            vec3 t1 = texture2D(map, q.zy * 0.21).rgb * bw.x + texture2D(map, q.xz * 0.21).rgb * bw.y + texture2D(map, q.xy * 0.21).rgb * bw.z;
            vec3 t2 = texture2D(map, q.zy * 0.047 + 0.37).rgb * bw.x + texture2D(map, q.xz * 0.047 + 0.37).rgb * bw.y + texture2D(map, q.xy * 0.047 + 0.37).rgb * bw.z;
            float lum2 = dot(t2, vec3(0.3, 0.55, 0.15));
            vec3 rock = t1 * (0.62 + 0.85 * lum2);
          #else
            vec3 rock = vec3(0.45, 0.42, 0.38);
          #endif
          float macro = f52Fbm(q * 0.11);
          float mid = f52Fbm(q * 0.52 + 11.0);
          vec3 warm = mix(vec3(0.62, 0.55, 0.46), vec3(0.42, 0.40, 0.39), macro);
          vec3 dark = mix(vec3(0.20, 0.19, 0.20), vec3(0.33, 0.26, 0.22), mid);
          vec3 tintC = mix(warm, dark, uF52Volcano);
          float rl = dot(rock, vec3(0.3, 0.55, 0.15));
          rock = mix(rock, tintC * (0.55 + 1.15 * rl), 0.72);
          float strata = sin(q.y * 3.1 + macro * 7.0 + mid * 2.0);
          rock *= 0.88 + 0.14 * smoothstep(-0.2, 0.6, strata);
          rock *= 0.80 + 0.30 * smoothstep(0.25, 0.75, mid);
          float flat_ = smoothstep(0.42, 0.80, nW.y + (mid - 0.5) * 0.45);
          float alt = smoothstep(0.7, 2.4, q.y);
          float lushK = flat_ * alt * uF52Lush;
          vec3 grassA = vec3(0.10, 0.25, 0.06);
          vec3 grassB = vec3(0.27, 0.42, 0.11);
          vec3 grass = mix(grassA, grassB, f52Fbm(q * 1.3 + 3.0)) * (0.75 + 0.5 * mid);
          rock = mix(rock, grass, clamp(lushK, 0.0, 0.92));
          float vines = smoothstep(0.58, 0.80, f52Fbm(vec3(q.x * 0.9, q.y * 0.22, q.z * 0.9) + 5.0)) * (1.0 - flat_) * alt * uF52Lush;
          rock = mix(rock, vec3(0.13, 0.27, 0.08) * (0.8 + 0.4 * mid), vines * 0.62);
          float wet = 1.0 - smoothstep(0.15, 1.25, q.y + (mid - 0.5) * 0.5);
          rock = mix(rock, rock * vec3(0.42, 0.46, 0.44), wet * 0.85);
          float salt = smoothstep(0.30, 0.0, abs(q.y - 1.25 - (mid - 0.5) * 0.5)) * 0.10;
          rock += salt;
          rock = mix(rock, rock * vec3(0.72, 0.62, 0.58), uF52Volcano * smoothstep(6.0, 14.0, q.y) * 0.5);
          diffuseColor.rgb = rock;
        }
        `
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         {
           float wetR = 1.0 - smoothstep(0.15, 1.25, vF52Pos.y);
           roughnessFactor = mix(roughnessFactor, 0.38, wetR * 0.8);
         }`
      );
  };
  mat.customProgramCacheKey = () => `f52_rock_${volcano ? 'v' : 'c'}_${lush}`;
  mat.needsUpdate = true;
}

function patchSandMaterial(mat) {
  if (mat.userData._f52Sand) return;
  mat.userData._f52Sand = true;
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vF52Pos;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvF52Pos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vF52Pos;\n${ROCK_COMMON}`)
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
         {
           vec3 q = vF52Pos;
           float n1 = f52Fbm(q * 0.35);
           float n2 = f52Fbm(q * 2.4 + 9.0);
           diffuseColor.rgb *= mix(vec3(0.92, 0.88, 0.80), vec3(1.10, 1.04, 0.92), n1) * (0.94 + 0.12 * n2);
           float wrack = smoothstep(0.10, 0.0, abs(q.y - 0.62 - (n1 - 0.5) * 0.30)) * smoothstep(0.45, 0.75, n2);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.25, 0.17), wrack * 0.55);
           float wet = 1.0 - smoothstep(0.26, 0.60, q.y + (n1 - 0.5) * 0.16);
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.56, 0.52, 0.46), wet);
         }`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         {
           float wetS = 1.0 - smoothstep(0.26, 0.60, vF52Pos.y);
           roughnessFactor = mix(roughnessFactor, 0.22, wetS * 0.85);
         }`
      );
  };
  mat.customProgramCacheKey = () => 'f52_sand';
  mat.needsUpdate = true;
}

export function finishIslandModel(root, file) {
  if (!(file.startsWith('island_') || file === 'fort_coastal.glb')) return;
  let seed = 0;
  for (let i = 0; i < file.length; i++) seed = (seed * 31 + file.charCodeAt(i)) % 97;
  const volcano = file === 'island_volcano.glb';
  root.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const mn = o.material.name || '';
    if (mn.startsWith('CliffRock') || mn.startsWith('RockCoral')) {
      sculptRock(o, seed, 36000);
      patchRockMaterial(o.material, { lush: volcano || mn.includes('Volcano') ? 0.22 : 1.0, volcano: volcano || mn.includes('Volcano') });
    } else if (mn.startsWith('IslandVeg') || mn.startsWith('TropGrass')) {
      sculptRock(o, seed, 18000);
      patchRockMaterial(o.material, { lush: mn.includes('Light') ? 1.55 : 1.25, volcano: false });
    } else if (mn.startsWith('SandGold')) {
      patchSandMaterial(o.material);
    }
  });
}
