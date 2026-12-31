// Les Corsaires de l'Archipel — Équipage sculpté (finition Fable 5.2)
// Remplace les marins « figurines » (cylindres, cou-tube, torse-seau) par des corps aux formes organiques :
// membres fuselés (cuisse/genou/mollet, bras/coude/avant-bras), torse à épaules et taille, tête sculptée
// (mâchoire, nez, oreilles, yeux, sourcils, barbe), mains à doigts, vêtements (marinière rayée, gilet ouvert,
// culotte bouffante, ceinture d'étoffe, bottes à revers, manteau de capitaine à galons).
// Les pivots d'animation du modèle (jambes, bras, torse, tête, cape, foulard, panache) sont conservés :
// toutes les animations existantes continuent de fonctionner à l'identique.

import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

const _c = new THREE.Color();

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

// Surface de révolution généralisée le long d'une colonne de sections {p:[x,y,z], rx, rz, col?, n?}
// rx = demi-largeur (axe X local du repère), rz = demi-épaisseur ; n = exposant de superellipse (2 = ellipse).
function loft(sections, { radial = 12, sub = 3, color = '#ffffff', capStart = true, capEnd = true, colorFn = null, uScale = 3, vScale = 1 } = {}) {
  const pts = [];
  const N = sections.length;
  for (let i = 0; i < N - 1; i++) {
    const s0 = sections[Math.max(0, i - 1)];
    const s1 = sections[i];
    const s2 = sections[i + 1];
    const s3 = sections[Math.min(N - 1, i + 2)];
    const steps = i === N - 2 ? sub + 1 : sub;
    for (let k = 0; k < steps; k++) {
      const t = k / sub;
      pts.push({
        x: catmull(s0.p[0], s1.p[0], s2.p[0], s3.p[0], t),
        y: catmull(s0.p[1], s1.p[1], s2.p[1], s3.p[1], t),
        z: catmull(s0.p[2], s1.p[2], s2.p[2], s3.p[2], t),
        rx: Math.max(0.0005, catmull(s0.rx, s1.rx, s2.rx, s3.rx, t)),
        rz: Math.max(0.0005, catmull(s0.rz ?? s0.rx, s1.rz ?? s1.rx, s2.rz ?? s2.rx, s3.rz ?? s3.rx, t)),
        n: (s1.n ?? 2) + ((s2.n ?? 2) - (s1.n ?? 2)) * t,
        f: (i + t) / (N - 1),
      });
    }
  }
  const rings = pts.length;
  const cols = radial + 1;
  const pos = [];
  const uv = [];
  const col = [];
  const idx = [];
  const T = new THREE.Vector3();
  const R = new THREE.Vector3();
  const B = new THREE.Vector3();
  const base = new THREE.Color(color);
  let prevR = null;
  for (let i = 0; i < rings; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(rings - 1, i + 1)];
    T.set(b.x - a.x, b.y - a.y, b.z - a.z).normalize();
    // Repère stable : X local = axe X monde projeté (ou repère précédent transporté)
    if (prevR) R.copy(prevR);
    else R.set(1, 0, 0);
    R.addScaledVector(T, -R.dot(T));
    if (R.lengthSq() < 1e-6) R.set(0, 0, 1).addScaledVector(T, -T.z);
    R.normalize();
    prevR = R.clone();
    B.crossVectors(T, R).normalize();
    const p = pts[i];
    const e = 2 / p.n;
    for (let j = 0; j < cols; j++) {
      const ang = (j / radial) * Math.PI * 2;
      const cs = Math.cos(ang);
      const sn = Math.sin(ang);
      const ex = Math.sign(cs) * Math.pow(Math.abs(cs), e) * p.rx;
      const ez = Math.sign(sn) * Math.pow(Math.abs(sn), e) * p.rz;
      pos.push(p.x + R.x * ex + B.x * ez, p.y + R.y * ex + B.y * ez, p.z + R.z * ex + B.z * ez);
      uv.push((j / radial) * uScale, p.f * vScale * (N - 1) * 0.6);
      if (colorFn) {
        const cc = colorFn(p.f, j / radial, _c.copy(base));
        col.push(cc.r, cc.g, cc.b);
      } else {
        col.push(base.r, base.g, base.b);
      }
    }
  }
  for (let i = 0; i < rings - 1; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * cols + j;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const addCap = (ringIndex, flip) => {
    const p = pts[ringIndex];
    const center = pos.length / 3;
    pos.push(p.x, p.y, p.z);
    uv.push(0.5, p.f);
    const ci = ringIndex * cols * 3;
    col.push(col[ci], col[ci + 1], col[ci + 2]);
    for (let j = 0; j < radial; j++) {
      const a = ringIndex * cols + j;
      const b = a + 1;
      if (flip) idx.push(center, a, b);
      else idx.push(center, b, a);
    }
  };
  if (capStart) addCap(0, true);
  if (capEnd) addCap(rings - 1, false);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Couture : moyenne des normales de la première et de la dernière colonne (aucune arête visible)
  const nrm = g.getAttribute('normal');
  for (let i = 0; i < rings; i++) {
    const a = i * cols;
    const b = a + radial;
    const nx = nrm.getX(a) + nrm.getX(b);
    const ny = nrm.getY(a) + nrm.getY(b);
    const nz = nrm.getZ(a) + nrm.getZ(b);
    const l = Math.hypot(nx, ny, nz) || 1;
    nrm.setXYZ(a, nx / l, ny / l, nz / l);
    nrm.setXYZ(b, nx / l, ny / l, nz / l);
  }
  return g;
}

function blob(cx, cy, cz, sx, sy, sz, color, { seg = 10, rot = null } = {}) {
  const g = new THREE.SphereGeometry(1, seg, Math.max(6, Math.round(seg * 0.7)));
  g.scale(sx, sy, sz);
  if (rot) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])));
  g.translate(cx, cy, cz);
  paint(g, color);
  return g;
}

function paint(g, color) {
  const n = g.getAttribute('position').count;
  const arr = new Float32Array(n * 3);
  _c.set(color);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = _c.r;
    arr[i * 3 + 1] = _c.g;
    arr[i * 3 + 2] = _c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function mergeAll(list) {
  const clean = list.filter(Boolean).map((g) => {
    const ng = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(ng.attributes)) {
      if (k !== 'position' && k !== 'normal' && k !== 'uv' && k !== 'color') ng.deleteAttribute(k);
    }
    return ng;
  });
  if (!clean.length) return null;
  return mergeGeometries(clean, false);
}

let _crewMat = null;
function getCrewMaterial(textureBank) {
  if (_crewMat) return _crewMat;
  _crewMat = new THREE.MeshStandardMaterial({
    name: 'F52CrewBody',
    vertexColors: true,
    roughness: 0.78,
    metalness: 0.0,
  });
  const cloth = textureBank?.pbr?.crewCloth;
  if (cloth?.normalMap) {
    _crewMat.normalMap = cloth.normalMap;
    _crewMat.normalScale = new THREE.Vector2(0.32, 0.32);
  }
  return _crewMat;
}

// Pour une colonne montante (torse, tête) : 1 = face avant du personnage (-Z), 0 = dos
function frontUp(u) {
  const d = Math.abs(u - 0.75);
  return 1 - Math.min(d, 1 - d) * 2;
}

function shade(hex, k) {
  const c = new THREE.Color(hex);
  c.multiplyScalar(k);
  return `#${c.getHexString()}`;
}

// ---------- Morceaux du corps (chacun dans le repère local de son pivot) ----------

function buildLeg(side, look, lod) {
  const rad = lod ? 8 : 14;
  const sub = lod ? 2 : 4;
  const parts = [];
  const sx = side; // -1 gauche, +1 droite
  // Culotte de marin bouffante et solide (jambes bien étoffées, zéro bâton!)
  parts.push(
    loft(
      [
        { p: [-sx * 0.012, 0.080, 0.0], rx: 0.098, rz: 0.110 },
        { p: [0, -0.06, 0.004], rx: 0.118, rz: 0.126 },
        { p: [0.005 * sx, -0.24, 0.0], rx: 0.110, rz: 0.116 },
        { p: [0.006 * sx, -0.40, -0.012], rx: 0.098, rz: 0.102 },
        { p: [0.006 * sx, -0.485, -0.012], rx: 0.102, rz: 0.106 },
        { p: [0.006 * sx, -0.515, -0.010], rx: 0.072, rz: 0.076 },
      ],
      {
        radial: rad,
        sub,
        color: look.pants,
        capStart: true,
        capEnd: true,
        colorFn: (f, u, c) => c.multiplyScalar(0.86 + 0.14 * Math.sin(u * Math.PI * 2 * 5 + f * 9) * 0.5 + 0.07),
      }
    )
  );
  if (look.boots) {
    // Grosses bottes de marin en cuir à revers épais & renforts
    parts.push(
      loft(
        [
          { p: [0.006 * sx, -0.445, -0.010], rx: 0.072, rz: 0.074 },
          { p: [0.006 * sx, -0.465, -0.010], rx: 0.108, rz: 0.112 },
          { p: [0.006 * sx, -0.535, -0.006], rx: 0.102, rz: 0.106 },
          { p: [0.006 * sx, -0.555, -0.004], rx: 0.082, rz: 0.088 },
          { p: [0.006 * sx, -0.665, 0.010], rx: 0.074, rz: 0.084 },
          { p: [0.008 * sx, -0.80, 0.012], rx: 0.060, rz: 0.068 },
          { p: [0.008 * sx, -0.875, 0.006], rx: 0.058, rz: 0.068 },
        ],
        { radial: rad, sub, color: look.leather, capStart: false, capEnd: true }
      )
    );
  } else {
    // Mollet musclé + bas de marin + cheville
    parts.push(
      loft(
        [
          { p: [0.006 * sx, -0.495, -0.010], rx: 0.062, rz: 0.065 },
          { p: [0.006 * sx, -0.60, 0.012], rx: 0.066, rz: 0.074 },
          { p: [0.008 * sx, -0.74, 0.012], rx: 0.050, rz: 0.056 },
          { p: [0.008 * sx, -0.86, 0.006], rx: 0.042, rz: 0.048 },
          { p: [0.008 * sx, -0.885, 0.004], rx: 0.044, rz: 0.052 },
        ],
        { radial: rad, sub, color: look.stockings || look.skin, capStart: false, capEnd: true }
      )
    );
  }
  // Pied / grosse botte (axe vers l'avant = -Z), semelle à y = -0.93
  parts.push(
    loft(
      [
        { p: [0.008 * sx, -0.896, 0.078], rx: 0.036, rz: 0.030 },
        { p: [0.008 * sx, -0.884, 0.042], rx: 0.054, rz: 0.050 },
        { p: [0.010 * sx, -0.882, -0.030], rx: 0.058, rz: 0.052 },
        { p: [0.014 * sx, -0.894, -0.115], rx: 0.062, rz: 0.038 },
        { p: [0.016 * sx, -0.902, -0.180], rx: 0.054, rz: 0.028 },
        { p: [0.016 * sx, -0.908, -0.215], rx: 0.028, rz: 0.018 },
      ],
      { radial: lod ? 8 : 12, sub: lod ? 2 : 3, color: look.boots ? look.leather : look.shoes }
    )
  );
  if (!lod) {
    // Boucle de laiton doré
    parts.push(blob(0.012 * sx, -0.865, -0.088, 0.034, 0.014, 0.024, '#e5b248', { seg: 6 }));
  }
  const g = mergeAll(parts);
  // Aplomb de marin : pieds légèrement écartés et ouverts, genou fléchi (posture stable sur le pont)
  if (g) {
    const pa = g.getAttribute('position');
    for (let i = 0; i < pa.count; i++) {
      const y = pa.getY(i);
      const d = Math.min(1, Math.max(0, -y / 0.93));
      const x = pa.getX(i);
      const z = pa.getZ(i);
      const knee = Math.exp(-((y + 0.47) * (y + 0.47)) / 0.03);
      const toe = d > 0.9 ? (z < 0 ? -z : 0) : 0;
      pa.setXYZ(i, x + sx * (0.040 * d + toe * 0.22), y, z - knee * 0.026 + (side === 1 ? 0.014 : -0.014) * d);
    }
  }
  return g;
}

function buildTorso(look, lod) {
  const rad = lod ? 10 : 18;
  const sub = lod ? 2 : 4;
  const parts = [];
  const isCap = look.kind === 'captain';
  const stripe = look.striped;
  const shW = isCap ? 1.12 : 1.06;
  // Buste athlétique à vraies épaules carrées et trapèzes solides (zéro cou allumette!)
  const bodySections = [
    { p: [0, -0.115, 0.004], rx: 0.105, rz: 0.082, n: 2.2 },
    { p: [0, -0.08, 0.004], rx: 0.168, rz: 0.122, n: 2.3 },
    { p: [0, 0.02, 0.004], rx: 0.158, rz: 0.116, n: 2.3 },
    { p: [0, 0.11, 0.002], rx: 0.146, rz: 0.110, n: 2.3 },
    { p: [0, 0.25, -0.006], rx: 0.180 * shW, rz: 0.128, n: 2.5 },
    { p: [0, 0.36, -0.010], rx: 0.202 * shW, rz: 0.136, n: 2.7 },
    { p: [0, 0.435, -0.002], rx: 0.205 * shW, rz: 0.120, n: 2.8 },
    { p: [0, 0.472, 0.002], rx: 0.152 * shW, rz: 0.098, n: 2.4 },
    { p: [0, 0.502, 0.004], rx: 0.088, rz: 0.082, n: 2.0 },
  ];
  const shirtCol = new THREE.Color(look.shirt);
  const stripeCol = new THREE.Color(look.stripe || '#27456b');
  const vestCol = look.vest ? new THREE.Color(look.vest) : null;
  parts.push(
    loft(bodySections, {
      radial: rad,
      sub,
      color: look.shirt,
      uScale: 5,
      colorFn: (f, u, c) => {
        const front = frontUp(u); // 1 = plein avant, 0 = plein dos
        c.copy(shirtCol);
        if (stripe && f > 0.12 && f < 0.90) {
          const band = Math.sin(f * 62.0);
          if (band > 0.1) c.copy(stripeCol);
        }
        if (vestCol && f > 0.14 && f < 0.92 && front < 0.68 + (f - 0.5) * 0.28) {
          c.copy(vestCol).multiplyScalar(0.9 + 0.1 * Math.sin(u * 40));
        }
        if (f <= 0.13) c.set(look.pants);
        c.multiplyScalar(0.90 + 0.10 * Math.sin(Math.min(1, f * 1.2) * Math.PI));
        return c;
      },
    })
  );
  // Large ceinture d'étoffe nouée + pan qui retombe
  const sash = look.sash;
  parts.push(
    loft(
      [
        { p: [0, -0.015, 0.004], rx: 0.162, rz: 0.122, n: 2.3 },
        { p: [0, 0.0, 0.004], rx: 0.174, rz: 0.132, n: 2.3 },
        { p: [0, 0.055, 0.004], rx: 0.168, rz: 0.128, n: 2.3 },
        { p: [0, 0.105, 0.003], rx: 0.158, rz: 0.122, n: 2.3 },
        { p: [0, 0.118, 0.003], rx: 0.148, rz: 0.114, n: 2.3 },
      ],
      {
        radial: rad,
        sub: lod ? 1 : 2,
        color: sash,
        capStart: false,
        capEnd: false,
        colorFn: (f, u, c) => c.multiplyScalar(0.82 + 0.18 * (0.5 + 0.5 * Math.sin(f * 16 + u * 6))),
      }
    )
  );
  parts.push(blob(-0.138, 0.045, -0.082, 0.044, 0.036, 0.032, shade(sash, 0.9), { seg: 8 }));
  parts.push(
    loft(
      [
        { p: [-0.142, 0.03, -0.090], rx: 0.034, rz: 0.012 },
        { p: [-0.162, -0.10, -0.095], rx: 0.040, rz: 0.010 },
        { p: [-0.170, -0.24, -0.084], rx: 0.044, rz: 0.009 },
        { p: [-0.172, -0.33, -0.075], rx: 0.022, rz: 0.007 },
      ],
      { radial: 6, sub: 2, color: shade(sash, 0.85) }
    )
  );

  if (isCap) {
    // Manteau long de capitaine cintré à carrure puissante, galons d'or (dos + devant) et COL MONTANT SCULPTÉ !
    const coat = new THREE.Color(look.coat);
    const lining = new THREE.Color(look.shirt);
    parts.push(
      loft(
        [
          { p: [0, 0.515, 0.010], rx: 0.112, rz: 0.096, n: 2.2 }, // Haut du col montant corsaire !
          { p: [0, 0.472, 0.004], rx: 0.178, rz: 0.116, n: 2.5 }, // Trapèzes / naissance du col
          { p: [0, 0.435, -0.004], rx: 0.236, rz: 0.134, n: 2.8 }, // Larges épaules carrées
          { p: [0, 0.35, -0.012], rx: 0.224, rz: 0.150, n: 2.6 },
          { p: [0, 0.24, -0.006], rx: 0.194, rz: 0.140, n: 2.5 },
          { p: [0, 0.11, 0.004], rx: 0.174, rz: 0.132, n: 2.4 },
          { p: [0, -0.02, 0.012], rx: 0.194, rz: 0.148, n: 2.4 },
          { p: [0, -0.22, 0.030], rx: 0.222, rz: 0.170, n: 2.3 },
          { p: [0, -0.44, 0.052], rx: 0.252, rz: 0.194, n: 2.3 },
          { p: [0, -0.52, 0.060], rx: 0.262, rz: 0.200, n: 2.3 },
        ],
        {
          radial: rad + 2,
          sub,
          color: look.coat,
          capStart: false,
          capEnd: false,
          uScale: 6,
          colorFn: (f, u, c) => {
            const front = Math.abs(((u + 0.25) % 1) - 0.5) * 2;
            c.copy(coat);
            // Col montant galonné d'or tout autour (très lisible de dos !)
            if (f < 0.07) {
              c.copy(coat).multiplyScalar(0.85);
              if (f < 0.024) c.set('#e5b44c');
              return c;
            }
            // Ouverture frontale : gilet/chemise clairs + galon doré le long des bords
            const open = 0.955 - f * 0.05;
            if (front > open) c.copy(lining).multiplyScalar(f > 0.5 ? 0.55 : 1.0);
            else if (front > open - 0.032) c.set('#e0ad42');
            // Galon doré sur la couture dorsale & bas du manteau
            if (f > 0.945 || (front < 0.045 && f > 0.48)) c.set('#e0ad42');
            c.multiplyScalar(0.85 + 0.15 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 9 + f * 5)));
            return c;
          },
        }
      )
    );
    // Grosses épaulettes dorées à franges (bien visibles de dos comme de face!)
    for (const s of [-1, 1]) {
      parts.push(blob(s * 0.215, 0.456, 0.002, 0.088, 0.028, 0.072, '#e6b64c', { seg: 8 }));
      parts.push(blob(s * 0.254, 0.422, 0.002, 0.048, 0.040, 0.074, '#c48d28', { seg: 8 }));
      // Bouton doré d'attache de cape sur la clavicule
      parts.push(blob(s * 0.130, 0.450, -0.072, 0.022, 0.022, 0.016, '#f0c85e', { seg: 6 }));
    }
    // Jabot de dentelle
    parts.push(blob(0, 0.415, -0.128, 0.046, 0.030, 0.016, '#f4ecdc', { seg: 8 }));
    parts.push(blob(0, 0.372, -0.138, 0.036, 0.032, 0.014, '#efe6d2', { seg: 8 }));
    parts.push(blob(0, 0.330, -0.144, 0.026, 0.028, 0.012, '#e9dfca', { seg: 8 }));
    // Baudrier de cuir complet (devant + DOS bien visible depuis la caméra joueur!) + grosse boucle dorée
    parts.push(
      loft(
        [
          { p: [0.195, 0.44, -0.030], rx: 0.028, rz: 0.010 },
          { p: [0.11, 0.33, -0.150], rx: 0.030, rz: 0.010 },
          { p: [-0.04, 0.17, -0.146], rx: 0.030, rz: 0.010 },
          { p: [-0.168, 0.03, -0.095], rx: 0.030, rz: 0.010 },
        ],
        { radial: 6, sub: 3, color: look.leather }
      )
    );
    parts.push(
      loft(
        [
          { p: [0.195, 0.44, 0.030], rx: 0.028, rz: 0.010 },
          { p: [0.10, 0.32, 0.148], rx: 0.030, rz: 0.010 },
          { p: [-0.05, 0.16, 0.142], rx: 0.030, rz: 0.010 },
          { p: [-0.168, 0.03, 0.095], rx: 0.030, rz: 0.010 },
        ],
        { radial: 6, sub: 3, color: look.leather }
      )
    );
    parts.push(blob(0.035, 0.255, -0.156, 0.030, 0.034, 0.012, '#e5b248', { seg: 6 }));
    parts.push(blob(0.020, 0.240, 0.152, 0.026, 0.030, 0.012, '#e5b248', { seg: 6 }));
    if (!lod) {
      for (let b = 0; b < 5; b++) {
        const y = 0.30 - b * 0.075;
        parts.push(blob(-0.068 - b * 0.004, y, -0.142 - (b > 2 ? 0.006 : 0), 0.013, 0.013, 0.009, '#efc058', { seg: 5 }));
        parts.push(blob(0.068 + b * 0.004, y, -0.142 - (b > 2 ? 0.006 : 0), 0.013, 0.013, 0.009, '#efc058', { seg: 5 }));
      }
    }
  } else {
    // Foulard / col marin noué épais autour du cou (habille 100 % la nuque des matelots — fini le cou-cylindre!)
    parts.push(
      loft(
        [
          { p: [0, 0.445, 0.002], rx: 0.132, rz: 0.106, n: 2.2 },
          { p: [0, 0.478, 0.004], rx: 0.114, rz: 0.096, n: 2.1 },
          { p: [0, 0.506, 0.004], rx: 0.094, rz: 0.084, n: 2.0 },
        ],
        { radial: lod ? 8 : 12, sub: 2, color: shade(sash, 0.92), capStart: false, capEnd: false }
      )
    );
    // Ceinturon de cuir + boucle, sabre d'abordage au côté
    parts.push(
      loft(
        [
          { p: [0, -0.050, 0.004], rx: 0.172, rz: 0.128, n: 2.3 },
          { p: [0, -0.040, 0.004], rx: 0.178, rz: 0.134, n: 2.3 },
          { p: [0, -0.015, 0.004], rx: 0.178, rz: 0.134, n: 2.3 },
          { p: [0, -0.005, 0.004], rx: 0.170, rz: 0.126, n: 2.3 },
        ],
        { radial: rad, sub: 1, color: look.leather, capStart: false, capEnd: false }
      )
    );
    parts.push(blob(0.02, -0.028, -0.134, 0.032, 0.025, 0.010, '#e5b248', { seg: 6 }));
    if (!lod) {
      parts.push(
        loft(
          [
            { p: [0.180, -0.02, -0.02], rx: 0.018, rz: 0.009 },
            { p: [0.198, -0.16, 0.03], rx: 0.022, rz: 0.009 },
            { p: [0.212, -0.34, 0.10], rx: 0.018, rz: 0.008 },
            { p: [0.216, -0.42, 0.15], rx: 0.007, rz: 0.005 },
          ],
          { radial: 6, sub: 2, color: '#3a2a20' }
        )
      );
      parts.push(blob(0.178, 0.01, -0.03, 0.024, 0.028, 0.024, '#e5b248', { seg: 6 }));
    }
  }
  return mergeAll(parts);
}

function ikElbow(hand, side, upper, fore) {
  const H = new THREE.Vector3(hand[0], hand[1], hand[2]);
  let D = H.length();
  const maxD = upper + fore - 0.015;
  if (D > maxD) {
    H.multiplyScalar(maxD / D);
    D = maxD;
  }
  const dir = H.clone().normalize();
  const a = (upper * upper - fore * fore + D * D) / (2 * D);
  const h = Math.sqrt(Math.max(0.0001, upper * upper - a * a));
  // Coude franchement galbé vers l'extérieur & l'arrière (fini les bras droits en bâtons!)
  const pref = new THREE.Vector3(side * 0.78, -0.44, 0.56);
  pref.addScaledVector(dir, -pref.dot(dir)).normalize();
  const E = dir.clone().multiplyScalar(a).addScaledVector(pref, h);
  return { E, H };
}

function buildArm(side, look, hand, lod) {
  const rad = lod ? 8 : 12;
  const sub = lod ? 2 : 4;
  const parts = [];
  const isCap = look.kind === 'captain';
  const { E, H } = ikElbow(hand, side, 0.295, 0.265);
  const mid = (A, Bv, t, off = 0) => [A.x + (Bv.x - A.x) * t, A.y + (Bv.y - A.y) * t + off, A.z + (Bv.z - A.z) * t];
  const S = new THREE.Vector3(0, 0, 0);
  const sleeveCol = isCap ? look.coat : look.sleeve || look.shirt;
  const stripeCol = new THREE.Color(look.stripe || '#27456b');
  const baseCol = new THREE.Color(sleeveCol);
  const striped = look.striped && !isCap;
  const sleeveEnd = isCap ? 0.88 : look.sleeveLen ?? 0.48; // fraction de l'avant-bras couverte

  // Épaule musclée + manche bouffante galbée + gros parement/revers galonné d'or sur le capitaine !
  parts.push(
    loft(
      [
        { p: [-side * 0.042, 0.012, 0.0], rx: 0.076, rz: 0.080 },
        { p: [side * 0.006, 0.006, 0.0], rx: isCap ? 0.092 : 0.082, rz: isCap ? 0.092 : 0.084 },
        { p: mid(S, E, 0.36), rx: isCap ? 0.082 : 0.074, rz: isCap ? 0.084 : 0.076 },
        { p: mid(S, E, 0.74), rx: isCap ? 0.072 : 0.066, rz: isCap ? 0.074 : 0.068 },
        { p: [E.x, E.y, E.z], rx: isCap ? 0.068 : 0.062, rz: isCap ? 0.070 : 0.064 },
        { p: mid(E, H, sleeveEnd * 0.58), rx: isCap ? 0.070 : 0.064, rz: isCap ? 0.072 : 0.066 },
        { p: mid(E, H, sleeveEnd), rx: isCap ? 0.088 : 0.072, rz: isCap ? 0.090 : 0.074 },
        { p: mid(E, H, sleeveEnd + 0.03), rx: 0.044, rz: 0.044 },
      ],
      {
        radial: rad,
        sub,
        color: sleeveCol,
        uScale: 3,
        colorFn: (f, u, c) => {
          c.copy(baseCol);
          if (striped && Math.sin(f * 70.0) > 0.1) c.copy(stripeCol);
          if (isCap && f > 0.76 && f < 0.93) c.set(f > 0.84 ? '#e5b44c' : look.leather);
          if (!isCap && f > 0.88) c.multiplyScalar(0.82);
          return c;
        },
      }
    )
  );
  // Avant-bras musclé (si manche retroussée) + poignet de cuir
  if (!isCap) {
    parts.push(
      loft(
        [
          { p: mid(E, H, Math.max(0.05, sleeveEnd - 0.08)), rx: 0.056, rz: 0.058 },
          { p: mid(E, H, 0.55), rx: 0.053, rz: 0.050 },
          { p: mid(E, H, 0.86), rx: 0.040, rz: 0.036 },
          { p: mid(E, H, 0.97), rx: 0.036, rz: 0.032 },
        ],
        { radial: rad, sub: lod ? 2 : 3, color: look.skin, capStart: false }
      )
    );
    if (look.wristBand) {
      parts.push(
        loft(
          [
            { p: mid(E, H, 0.72), rx: 0.048, rz: 0.045 },
            { p: mid(E, H, 0.80), rx: 0.046, rz: 0.043 },
            { p: mid(E, H, 0.88), rx: 0.043, rz: 0.039 },
          ],
          { radial: rad, sub: 1, color: look.leather, capStart: false, capEnd: false }
        )
      );
    }
  }
  // Main solide qui empoigne la barre ou l'écouvillon
  const fwd = H.clone().sub(E).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const sideV = new THREE.Vector3().crossVectors(fwd, up).normalize();
  if (sideV.lengthSq() < 0.5) sideV.set(1, 0, 0);
  const upV = new THREE.Vector3().crossVectors(sideV, fwd).normalize();
  const P = (a, b, c) => [H.x + fwd.x * a + sideV.x * b + upV.x * c, H.y + fwd.y * a + sideV.y * b + upV.y * c, H.z + fwd.z * a + sideV.z * b + upV.z * c];
  const handCol = isCap && look.gloves ? look.gloves : look.skin;
  parts.push(
    loft(
      [
        { p: P(-0.014, 0, 0), rx: 0.030, rz: 0.026 },
        { p: P(0.022, 0, 0.002), rx: 0.044, rz: 0.024 },
        { p: P(0.062, 0, 0.0), rx: 0.046, rz: 0.022 },
        { p: P(0.088, 0, -0.004), rx: 0.040, rz: 0.018 },
      ],
      { radial: lod ? 6 : 10, sub: 2, color: handCol }
    )
  );
  if (!lod) {
    for (let k = 0; k < 4; k++) {
      const off = (k - 1.5) * 0.0205;
      const len = k === 0 || k === 3 ? 0.054 : 0.064;
      parts.push(
        loft(
          [
            { p: P(0.078, off, -0.003), rx: 0.011, rz: 0.010 },
            { p: P(0.078 + len * 0.50, off, -0.014), rx: 0.010, rz: 0.0095 },
            { p: P(0.078 + len * 0.86, off, -0.036), rx: 0.009, rz: 0.0085 },
            { p: P(0.078 + len * 0.80, off, -0.056), rx: 0.0075, rz: 0.007 },
          ],
          { radial: 6, sub: 2, color: handCol }
        )
      );
    }
    parts.push(
      loft(
        [
          { p: P(0.018, -side * 0.030, -0.002), rx: 0.014, rz: 0.012 },
          { p: P(0.044, -side * 0.052, -0.014), rx: 0.012, rz: 0.011 },
          { p: P(0.068, -side * 0.056, -0.030), rx: 0.009, rz: 0.0085 },
        ],
        { radial: 6, sub: 2, color: handCol }
      )
    );
  } else {
    parts.push(blob(...P(0.105, 0, -0.016), 0.036, 0.018, 0.030, handCol, { seg: 6 }));
  }
  return mergeAll(parts);
}

function buildHead(look, lod, hasHat) {
  const rad = lod ? 10 : 18;
  const sub = lod ? 2 : 4;
  const parts = [];
  const skin = look.skin;
  // Cou TRÈS COURT, LARGE & MUSCLÉ (entièrement enveloppé par le col & la nuque — ZÉRO cou-cylindre!)
  parts.push(
    loft(
      [
        { p: [0, -0.045, 0.006], rx: 0.092, rz: 0.086 },
        { p: [0, -0.005, 0.004], rx: 0.082, rz: 0.078 },
        { p: [0, 0.032, -0.002], rx: 0.076, rz: 0.076 },
      ],
      { radial: lod ? 8 : 12, sub: 2, color: shade(skin, 0.90), capStart: false, capEnd: false }
    )
  );
  // Crâne + visage posé BAS sur le cou (mâchoire carrée virile, visage lisible!)
  const skinC = new THREE.Color(skin);
  parts.push(
    loft(
      [
        { p: [0, 0.022, -0.046], rx: 0.022, rz: 0.024 },
        { p: [0, 0.036, -0.034], rx: 0.048, rz: 0.052, n: 2.3 },
        { p: [0, 0.068, -0.018], rx: 0.072, rz: 0.082, n: 2.4 },
        { p: [0, 0.108, -0.008], rx: 0.084, rz: 0.098, n: 2.3 },
        { p: [0, 0.152, -0.002], rx: 0.088, rz: 0.104, n: 2.1 },
        { p: [0, 0.196, 0.004], rx: 0.086, rz: 0.104, n: 2.0 },
        { p: [0, 0.236, 0.008], rx: 0.072, rz: 0.090, n: 2.0 },
        { p: [0, 0.262, 0.012], rx: 0.044, rz: 0.056, n: 2.0 },
        { p: [0, 0.270, 0.014], rx: 0.012, rz: 0.016, n: 2.0 },
      ],
      {
        radial: rad,
        sub,
        color: skin,
        colorFn: (f, u, c) => {
          const front = frontUp(u);
          c.copy(skinC);
          if (front > 0.55 && f > 0.25 && f < 0.48) c.lerp(_tmpWarm, 0.18);
          if (look.beard && f < 0.34 && front > 0.12) c.lerp(_tmpHair.set(look.hair), look.beard);
          if (look.hairStyle !== 'bald') {
            const hairline = 0.50 + 0.10 * Math.sin(u * Math.PI * 2 * 6);
            if ((front < hairline && f > 0.22) || f > 0.78 + (front - 0.5) * 0.10) c.set(look.hair);
          } else if (front < 0.6 && f > 0.34 && f < 0.6) {
            c.lerp(_tmpHair.set(look.hair), 0.35);
          }
          return c;
        },
      }
    )
  );
  // Nez, arcades, oreilles
  parts.push(
    loft(
      [
        { p: [0, 0.166, -0.098], rx: 0.012, rz: 0.009 },
        { p: [0, 0.140, -0.114], rx: 0.014, rz: 0.014 },
        { p: [0, 0.116, -0.128], rx: 0.019, rz: 0.017 },
        { p: [0, 0.104, -0.116], rx: 0.017, rz: 0.012 },
      ],
      { radial: lod ? 6 : 8, sub: 2, color: shade(skin, 0.97) }
    )
  );
  parts.push(blob(0, 0.176, -0.092, 0.068, 0.014, 0.018, shade(skin, 0.93), { seg: 8 }));
  parts.push(blob(-0.088, 0.136, 0.004, 0.014, 0.028, 0.019, shade(skin, 0.92), { seg: 6 }));
  parts.push(blob(0.088, 0.136, 0.004, 0.014, 0.028, 0.019, shade(skin, 0.92), { seg: 6 }));
  if (!lod) {
    for (const s of [-1, 1]) {
      parts.push(blob(s * 0.034, 0.152, -0.090, 0.015, 0.0095, 0.009, '#efe9df', { seg: 8 }));
      parts.push(blob(s * 0.034, 0.152, -0.097, 0.0075, 0.0075, 0.004, look.eye || '#3b2a1c', { seg: 6 }));
      parts.push(blob(s * 0.034, 0.160, -0.093, 0.017, 0.005, 0.009, shade(skin, 0.80), { seg: 6 }));
      parts.push(blob(s * 0.036, 0.171, -0.096, 0.023, 0.006, 0.008, look.hair, { seg: 6, rot: [0, 0, s * -0.16] }));
    }
    parts.push(blob(0, 0.082, -0.098, 0.026, 0.0055, 0.009, '#8e4a3c', { seg: 6 }));
    parts.push(blob(0, 0.074, -0.095, 0.021, 0.0065, 0.009, shade(skin, 0.90), { seg: 6 }));
    if (look.moustache) {
      parts.push(blob(-0.022, 0.093, -0.104, 0.026, 0.0085, 0.010, look.hair, { seg: 6, rot: [0, 0, 0.30] }));
      parts.push(blob(0.022, 0.093, -0.104, 0.026, 0.0085, 0.010, look.hair, { seg: 6, rot: [0, 0, -0.30] }));
    }
    if (look.beard > 0.7) {
      parts.push(blob(0, 0.040, -0.056, 0.056, 0.044, 0.044, look.hair, { seg: 8 }));
    }
    if (look.earring) parts.push(blob(-0.094, 0.110, 0.004, 0.007, 0.014, 0.014, '#efc058', { seg: 6 }));
  }
  // Chevelure dense qui descend jusque sur la nuque et le col (rendu de dos superbe!)
  if (look.hairStyle !== 'bald') {
    const hc = new THREE.Color(look.hair);
    parts.push(
      loft(
        [
          { p: [0, 0.025, 0.068], rx: 0.064, rz: 0.040 },
          { p: [0, 0.080, 0.056], rx: 0.082, rz: 0.068 },
          { p: [0, 0.145, 0.044], rx: 0.088, rz: 0.080 },
          { p: [0, 0.205, 0.038], rx: 0.082, rz: 0.078 },
          { p: [0, 0.248, 0.030], rx: 0.060, rz: 0.064 },
          { p: [0, 0.270, 0.024], rx: 0.016, rz: 0.020 },
        ],
        {
          radial: lod ? 8 : 14,
          sub: lod ? 2 : 3,
          color: look.hair,
          colorFn: (f, u, c) => c.copy(hc).multiplyScalar(0.80 + 0.20 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 17 + f * 3))),
        }
      )
    );
    if (look.hairStyle === 'long') {
      // Crinière / cheveux corsaires épais retombant généreusement sous le tricorne sur tout le col et la nuque !
      parts.push(
        loft(
          [
            { p: [0, 0.14, 0.062], rx: 0.108, rz: 0.058 },
            { p: [0, 0.05, 0.080], rx: 0.118, rz: 0.054 },
            { p: [0, -0.03, 0.094], rx: 0.114, rz: 0.044 },
            { p: [0, -0.11, 0.102], rx: 0.092, rz: 0.032 },
            { p: [0, -0.17, 0.106], rx: 0.042, rz: 0.016 },
          ],
          {
            radial: lod ? 6 : 12,
            sub: 2,
            color: look.hair,
            colorFn: (f, u, c) => c.copy(hc).multiplyScalar(0.78 + 0.22 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 11))),
          }
        )
      );
    }
  }
  // Bandana noué (bandeau ajusté sur le front, bien intégré sous le tricorne si présent)
  if (look.bandana) {
    const bc = new THREE.Color(look.bandana);
    parts.push(
      loft(
        [
          { p: [0, 0.175, 0.010], rx: 0.088, rz: 0.112 },
          { p: [0, 0.188, 0.012], rx: 0.096, rz: 0.120 },
          { p: [0, 0.220, 0.016], rx: 0.092, rz: 0.114 },
          { p: [0, 0.248, 0.018], rx: 0.074, rz: 0.096 },
          { p: [0, hasHat ? 0.260 : 0.278, 0.020], rx: hasHat ? 0.054 : 0.040, rz: hasHat ? 0.068 : 0.054 },
          { p: [0, hasHat ? 0.264 : 0.286, 0.020], rx: 0.010, rz: 0.012 },
        ],
        {
          radial: rad,
          sub: lod ? 2 : 3,
          color: look.bandana,
          capStart: false,
          colorFn: (f, u, c) => c.copy(bc).multiplyScalar(0.82 + 0.18 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 7 + f * 14))),
        }
      )
    );
    parts.push(blob(-0.032, 0.190, 0.128, 0.030, 0.024, 0.022, shade(look.bandana, 0.85), { seg: 6 }));
  }
  const g = mergeAll(parts);
  // Proportions héroïques équilibrées (pas d'étirement vertical du cou!)
  if (g) {
    g.scale(1.12, 1.05, 1.10);
  }
  return g;
}

const _swappedUv = new WeakSet();
const _tmpWarm = new THREE.Color('#d98a6a');
const _tmpHair = new THREE.Color();

// ---------- Apparences ----------
const SKINS = ['#c98f66', '#b97c56', '#d6a47c', '#8f5c3e', '#c08a62'];
const HAIRS = ['#2a1c12', '#4a2f1a', '#1c1512', '#6b4a2a', '#3a3632'];

function colorOf(root, re, fallback) {
  let out = null;
  root.traverse((o) => {
    if (!out && o.isMesh && o.material && re.test(o.material.name || '') && o.material.color) {
      out = `#${o.material.color.getHexString()}`;
    }
  });
  return out || fallback;
}

function makeLook(root, kind, index, shipSeed) {
  const pick = (arr, k) => arr[(index * 3 + shipSeed + k) % arr.length];
  const sash = colorOf(root, /^CrewScarf/, '#b3261e');
  if (kind === 'captain') {
    return {
      kind,
      skin: pick(SKINS, 1),
      hair: pick(HAIRS, 0),
      hairStyle: 'long',
      beard: 0.85,
      moustache: true,
      earring: true,
      eye: '#2c2016',
      shirt: '#eadfc8',
      coat: colorOf(root, /^CaptainLeather/, '#5a1818'),
      pants: '#2a2622',
      leather: '#2e1c12',
      shoes: '#2e1c12',
      sash,
      bandana: sash,
      boots: true,
      gloves: '#3a2416',
    };
  }
  const vest = colorOf(root, new RegExp(`^Crew${index}_Vest`), '#4a3020');
  const variants = [
    { striped: true, vest: null, sleeveLen: 0.30, hairStyle: 'short', bandana: sash, beard: 0.45, wristBand: true, openChest: true },
    { striped: false, vest, sleeveLen: 0.52, hairStyle: 'long', bandana: null, beard: 0.7, moustache: true, wristBand: true },
    { striped: true, vest, sleeveLen: 0.22, hairStyle: 'bald', bandana: sash, beard: 0.9, earring: true, wristBand: true, openChest: true },
    { striped: false, vest: null, sleeveLen: 0.40, hairStyle: 'short', bandana: sash, beard: 0.3, moustache: true, openChest: true },
  ];
  const v = variants[(index - 1) % variants.length];
  return {
    kind,
    skin: pick(SKINS, 0),
    hair: pick(HAIRS, 2),
    eye: '#2c2016',
    shirt: v.striped ? '#ece4d2' : index % 2 ? '#d9cdb4' : '#c9d2d6',
    stripe: shipSeed % 2 ? '#7a2420' : '#27456b',
    pants: index % 2 ? '#3d3a36' : '#5a4a36',
    stockings: index % 2 ? '#d8cfbc' : null,
    leather: '#3a2416',
    shoes: '#2a1a10',
    sash,
    boots: index === 2,
    ...v,
  };
}

function bboxCenter(mesh) {
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  const c = new THREE.Vector3();
  mesh.geometry.boundingBox.getCenter(c);
  return c.applyMatrix4(mesh.matrix);
}

const KEEP_RE = /(Tricorne|Feather|Rammer|ScarfTails|Cape)/;

function removeOldBodyMeshes(pivot, stopAt) {
  const rm = [];
  const walk = (node) => {
    for (const ch of node.children) {
      if (stopAt.includes(ch)) continue;
      if (ch.isMesh) {
        if (!KEEP_RE.test(ch.name)) rm.push(ch);
      } else {
        walk(ch);
      }
    }
  };
  walk(pivot);
  for (const m of rm) {
    m.parent.remove(m);
    if (m.geometry) m.geometry.dispose();
  }
}

function addBodyMesh(pivot, geo, mat, name) {
  if (!geo) return;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = name;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  pivot.add(mesh);
}

function rebuildSailor(root, prefix, pivots, kind, index, shipSeed, mat, lod) {
  const { legL, legR, torso, armL, armR, head } = pivots;
  if (!torso || !head || !legL || !legR || !armL || !armR) return false;

  const look = makeLook(root, kind, index, shipSeed);

  // Position des mains de la pose d'origine (barre du gouvernail, écouvillon...) — conservée
  const handTarget = (arm, re, fallback) => {
    let m = null;
    arm.traverse((o) => {
      if (!m && o.isMesh && re.test(o.name)) m = o;
    });
    return m ? bboxCenter(m) : new THREE.Vector3(...fallback);
  };
  const hL = handTarget(armL, /HandL$/, [0.08, -0.42, -0.26]);
  const hR = handTarget(armR, /HandR$/, [-0.08, -0.42, -0.26]);

  let hasHat = false;
  head.traverse((o) => { if (/HatPivot$/.test(o.name)) hasHat = true; });
  if (hasHat && kind !== 'captain') look.bandana = look.bandana || look.sash;

  removeOldBodyMeshes(legL, []);
  removeOldBodyMeshes(legR, []);
  removeOldBodyMeshes(armL, []);
  removeOldBodyMeshes(armR, []);
  removeOldBodyMeshes(head, []);
  removeOldBodyMeshes(torso, [armL, armR, head]);
  // Bassin et autres pièces posées directement sous la racine du marin
  const rootNode = torso.parent;
  const strays = rootNode.children.filter((ch) => ch.isMesh && !KEEP_RE.test(ch.name));
  for (const s of strays) {
    rootNode.remove(s);
    if (s.geometry) s.geometry.dispose();
  }

  // Vraie carrure pirate solide & équilibrée (épaules carrées, tête bien posée sur le col, tricorne bas & ajusté!)
  const NEW_SHOULDER = kind === 'captain' ? 0.246 : 0.228;
  const NEW_HIP = 0.104;
  for (const [arm, side, hand] of [
    [armL, -1, hL],
    [armR, 1, hR],
  ]) {
    const dx = arm.position.x - side * NEW_SHOULDER;
    arm.position.x = side * NEW_SHOULDER;
    arm.position.y = 0.432;
    hand.x += dx;
    for (const ch of arm.children) ch.position.x += dx;
  }
  legL.position.x = -NEW_HIP;
  legR.position.x = NEW_HIP;
  head.position.y = kind === 'captain' ? 0.436 : 0.444;
  // Les couvre-chefs conservés sont enfoncés bas et bien ajustés sur le crâne (zéro flottement, zéro long cou!)
  head.traverse((o) => {
    if (/HatPivot$/.test(o.name)) {
      o.position.y = 0.156;
      o.scale.setScalar(1.08);
    }
    if (/ScarfPivot$/.test(o.name) && o.parent === head) o.position.set(-0.040, 0.175, 0.132);
  });

  torso.traverse((o) => {
    if (/CapePivot$/.test(o.name)) {
      o.position.y = 0.478;
      o.position.z = 0.120;
    }
  });

  addBodyMesh(legL, buildLeg(-1, look, lod), mat, `${prefix}_F52LegL`);
  addBodyMesh(legR, buildLeg(1, look, lod), mat, `${prefix}_F52LegR`);
  addBodyMesh(torso, buildTorso(look, lod), mat, `${prefix}_F52Torso`);
  addBodyMesh(armL, buildArm(-1, look, [hL.x, hL.y, hL.z], lod), mat, `${prefix}_F52ArmL`);
  addBodyMesh(armR, buildArm(1, look, [hR.x, hR.y, hR.z], lod), mat, `${prefix}_F52ArmR`);
  addBodyMesh(head, buildHead(look, lod, hasHat), mat, `${prefix}_F52Head`);
  return true;
}

// Point d'entrée : à appeler sur la scène d'un navire .glb juste après son chargement (avant optimisation)
export function rebuildShipCrew(root, file, textureBank) {
  if (!file.startsWith('ship_')) return 0;
  // Mâts, vergues et beaupré : fil du bois dans le sens de la longueur (plus d'effet « pile de rondelles »)
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry || !/^(MastAssembly|Bowsprit|Yard|Spar)/.test(o.name)) return;
    const uvA = o.geometry.getAttribute('uv');
    if (!uvA || _swappedUv.has(uvA)) return;
    _swappedUv.add(uvA);
    for (let i = 0; i < uvA.count; i++) {
      const u = uvA.getX(i);
      const v = uvA.getY(i);
      uvA.setXY(i, v * 0.35, u * 2.0);
    }
    uvA.needsUpdate = true;
  });
  const mat = getCrewMaterial(textureBank);
  const isPlayer = file === 'ship_brigantine.glb';
  let seed = 0;
  for (let i = 0; i < file.length; i++) seed = (seed * 31 + file.charCodeAt(i)) % 997;
  let count = 0;
  const cap = root.getObjectByName('CaptainRoot');
  if (cap) {
    const ok = rebuildSailor(
      root,
      'CaptainRoot',
      {
        legL: cap.getObjectByName('Captain_LegL_Pivot'),
        legR: cap.getObjectByName('Captain_LegR_Pivot'),
        torso: cap.getObjectByName('CaptainTorso'),
        armL: cap.getObjectByName('Captain_ArmL_Pivot'),
        armR: cap.getObjectByName('Captain_ArmR_Pivot'),
        head: cap.getObjectByName('Captain_HeadPivot'),
      },
      'captain',
      0,
      seed,
      mat,
      !isPlayer
    );
    if (ok) count++;
  }
  for (let i = 1; i <= 6; i++) {
    const cr = root.getObjectByName(`Crew${i}`);
    if (!cr) continue;
    const ok = rebuildSailor(
      root,
      `Crew${i}`,
      {
        legL: cr.getObjectByName(`Crew${i}_LegL_Pivot`),
        legR: cr.getObjectByName(`Crew${i}_LegR_Pivot`),
        torso: cr.getObjectByName(`Crew${i}_Torso`),
        armL: cr.getObjectByName(`Crew${i}_ArmL_Pivot`),
        armR: cr.getObjectByName(`Crew${i}_ArmR_Pivot`),
        head: cr.getObjectByName(`Crew${i}_HeadPivot`),
      },
      'crew',
      i,
      seed,
      mat,
      !isPlayer
    );
    if (ok) count++;
  }
  return count;
}
