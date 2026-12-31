// Les Corsaires de l'Archipel — Surclassement Architectural 3D des Navires (Fidèle à ref_4_bateau_3d_realiste.webp)
// Corrige les UVs horizontaux des bordés/sabords/galerie/focs + ajoute couronnement doré épousant la poupe,
// 3e lanterne royale centrale clonée sur LanternL, sabords calés au millimètre sur la coque, haubans/étais & flammes.
// Exécuté UNE SEULE FOIS au préchargement avant optimizeGlbScene -> 0 draw call supplémentaire, 60 FPS garantis !

import * as THREE from '../vendor/three.module.js';

function reprojectHullPlankUVs(mesh, uScale = 0.14, vScale = 0.28, normalizeV = false) {
  const geo = mesh.geometry;
  if (!geo) return;
  const pos = geo.getAttribute('position');
  if (!pos) return;
  if (!geo.getAttribute('normal')) geo.computeVertexNormals();
  const nrm = geo.getAttribute('normal');
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const minY = bb ? bb.min.y : 0;
  const spanY = bb ? Math.max(0.18, bb.max.y - bb.min.y) : 1;

  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ax = Math.abs(nrm.getX(i));
    const ay = Math.abs(nrm.getY(i));
    const az = Math.abs(nrm.getZ(i));

    let u, v;
    if (ay >= 0.72 && !normalizeV) {
      u = x * 0.34;
      v = z * 0.24;
    } else if (ax >= az * 0.75) {
      // Flancs bâbord / tribord : planches 100 % HORIZONTALES le long de Z (proue -> poupe) !
      u = z * uScale;
      v = normalizeV ? (y - minY) / spanY : y * vScale;
    } else {
      // Tableau arrière / étrave : planches horizontales le long de X
      u = x * (uScale * 1.45);
      v = normalizeV ? (y - minY) / spanY : y * vScale;
    }
    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

function reprojectSternWindowUVs(mesh) {
  const geo = mesh.geometry;
  if (!geo) return;
  const pos = geo.getAttribute('position');
  if (!pos) return;
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  if (!bb) return;
  const spanX = Math.max(0.25, bb.max.x - bb.min.x);
  const spanY = Math.max(0.18, bb.max.y - bb.min.y);
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uvs[i * 2] = Math.max(0, Math.min(1, (x - bb.min.x) / spanX));
    uvs[i * 2 + 1] = Math.max(0, Math.min(1, (y - bb.min.y) / spanY));
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

function reprojectJibUVs(mesh) {
  const geo = mesh.geometry;
  if (!geo) return;
  const pos = geo.getAttribute('position');
  if (!pos) return;
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  if (!bb) return;
  const spanZ = Math.max(0.25, bb.max.z - bb.min.z);
  const spanY = Math.max(0.25, bb.max.y - bb.min.y);
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = Math.max(0, Math.min(1, (pos.getZ(i) - bb.min.z) / spanZ));
    uvs[i * 2 + 1] = Math.max(0, Math.min(1, (pos.getY(i) - bb.min.y) / spanY));
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

function sampleHullHalfWidthAt(mesh, targetZ, targetY) {
  if (!mesh?.geometry) return 1.50;
  const pos = mesh.geometry.getAttribute('position');
  if (!pos) return 1.50;
  let maxX = 0;
  for (let i = 0; i < pos.count; i++) {
    const pz = pos.getZ(i);
    const py = pos.getY(i);
    if (Math.abs(pz - targetZ) < 0.55 && Math.abs(py - targetY) < 0.55) {
      const ax = Math.abs(pos.getX(i));
      if (ax > maxX) maxX = ax;
    }
  }
  return maxX > 0.5 ? maxX : 1.50;
}

function sampleSternZAt(mesh, targetX, targetY) {
  if (!mesh?.geometry) return 5.72;
  const pos = mesh.geometry.getAttribute('position');
  if (!pos) return 5.72;
  let maxZ = -999;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    if (Math.abs(px - targetX) < 0.35 && Math.abs(py - targetY) < 0.45) {
      const pz = pos.getZ(i);
      if (pz > maxZ) maxZ = pz;
    }
  }
  return maxZ > 0 ? maxZ : 5.72;
}

function makeTube(p0, p1, radius, mat, radialSegs = 5) {
  const dir = new THREE.Vector3().subVectors(p1, p0);
  const len = dir.length();
  if (len < 0.01) return null;
  const geo = new THREE.CylinderGeometry(radius, radius, len, radialSegs, 1);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(p0).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

let _pennantMaterials = null;
function getSignalPennantMaterials() {
  if (_pennantMaterials) return _pennantMaterials;
  const makePennant = (c1, c2, c3) => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 128);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(250, 26);
    ctx.lineTo(206, 64);
    ctx.lineTo(250, 102);
    ctx.lineTo(0, 120);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, 256, 44);
    ctx.fillStyle = c2;
    ctx.fillRect(0, 44, 256, 40);
    ctx.fillStyle = c3;
    ctx.fillRect(0, 84, 256, 44);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 0; y < 128; y += 4) ctx.fillRect(0, y, 256, 1);
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false;
    return new THREE.MeshStandardMaterial({
      name: 'FlagSignalPennant',
      map: tex,
      roughness: 0.88,
      metalness: 0.0,
      alphaTest: 0.4,
      side: THREE.DoubleSide,
    });
  };
  _pennantMaterials = {
    royal: makePennant('#18488a', '#f2c648', '#b82220'),
    gold: makePennant('#c4221e', '#f5d262', '#1a3662'),
  };
  return _pennantMaterials;
}

export function upgradeShipModelHD(root, file) {
  if (!file || !file.startsWith('ship_')) return;

  root.updateMatrixWorld(true);

  let brassMat = null;
  let darkWoodMat = null;
  let ironMat = null;
  let ropeMat = null;
  let hullMainMesh = null;
  let hullStripeMesh = null;
  let sternWinMesh = null;

  const jibMaterial = new THREE.MeshStandardMaterial({
    name: 'SailJib',
    color: '#ffffff',
    roughness: 0.90,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  // 1. Corriger les UVs (planches horizontales droites, galerie géorgienne, focs en lin pur)
  root.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const mn = o.material.name || '';
    const on = o.name || '';

    if (mn.startsWith('BrassGold') && !brassMat) brassMat = o.material;
    else if (mn.startsWith('DarkWood') && !darkWoodMat) darkWoodMat = o.material;
    else if (mn.startsWith('IronDark') && !ironMat) ironMat = o.material;
    else if (mn.startsWith('RopeHemp') && !ropeMat) ropeMat = o.material;

    if (on === 'HullMain' || mn.startsWith('HullMain')) {
      hullMainMesh = o;
      reprojectHullPlankUVs(o, 0.14, 0.28, false);
    } else if (on === 'HullStripe' || mn.startsWith('HullStripe')) {
      hullStripeMesh = o;
      reprojectHullPlankUVs(o, 0.18, 1.0, true);
    } else if (mn.startsWith('CopperHull')) {
      reprojectHullPlankUVs(o, 0.22, 0.36, false);
    } else if (on === 'SternWindows' || mn.startsWith('SternWindow')) {
      sternWinMesh = o;
      reprojectSternWindowUVs(o);
    } else if (on.startsWith('SailJib')) {
      o.material = jibMaterial;
      reprojectJibUVs(o);
    }
  });

  if (!brassMat || !darkWoodMat || !hullMainMesh) return;

  hullMainMesh.geometry.computeBoundingBox();
  const hullBB = hullMainMesh.geometry.boundingBox;
  const hullHalfW = hullBB ? Math.max(Math.abs(hullBB.min.x), Math.abs(hullBB.max.x)) : 1.56;
  const sternZ = hullBB ? hullBB.max.z : 5.74;
  const bowZ = hullBB ? hullBB.min.z : -5.4;
  const sternTopY = hullBB ? hullBB.max.y : 2.32;

  const detailGroup = new THREE.Group();
  detailGroup.name = 'ShipHD_Architecture';

  // 2. CHÂTEAU ARRIÈRE DORÉ COURBÉ AU PLUS PRÈS DU TABLEAU (0 échelle qui flotte, épouse la courbe du bois!)
  let swMinX = -0.88, swMaxX = 0.88, swMinY = 1.28, swMaxY = 1.84;
  if (sternWinMesh?.geometry) {
    sternWinMesh.geometry.computeBoundingBox();
    const sbb = sternWinMesh.geometry.boundingBox;
    if (sbb) {
      swMinX = sbb.min.x;
      swMaxX = sbb.max.x;
      swMinY = sbb.min.y;
      swMaxY = sbb.max.y;
    }
  }
  const swW = Math.max(1.1, swMaxX - swMinX);
  const sternSurfaceAt = (x, y) => sampleSternZAt(sternWinMesh || hullMainMesh, x, y);

  // Courbe d'or sculptée au-dessus & au-dessous de la galerie vitrée épousant exactement le galbe de la poupe
  const addCurvedSternMoulding = (yPos, archLift, radius, widthFrac = 0.52) => {
    const pts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
      const u = (i / segs) * 2 - 1;
      const ax = u * (swW * widthFrac);
      const ay = yPos + Math.cos(u * Math.PI * 0.5) * archLift;
      const az = sternSurfaceAt(ax, Math.min(swMaxY, Math.max(swMinY, ay))) + 0.025;
      pts.push(new THREE.Vector3(ax, ay, az));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    detailGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, radius, 6, false), brassMat));
  };

  addCurvedSternMoulding(swMaxY + 0.03, 0.05, 0.030, 0.48);
  addCurvedSternMoulding(swMinY - 0.03, -0.02, 0.028, 0.47);
  addCurvedSternMoulding(sternTopY + 0.02, 0.22, 0.038, 0.47);

  // Médaillon blason royal doré central plaqué sur le couronnement de poupe
  const crestZ = sternSurfaceAt(0, sternTopY - 0.15) + 0.03;
  const crestMedallion = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 12), brassMat);
  crestMedallion.rotation.x = Math.PI * 0.5;
  crestMedallion.position.set(0, sternTopY + 0.14, crestZ);
  detailGroup.add(crestMedallion);

  // Volutes dorées d'angle plaquées proprement sur le couronnement (sans dépasser sur les côtés)
  for (const sgn of [-1, 1]) {
    const vx = sgn * (swW * 0.36);
    const vz = sternSurfaceAt(vx, swMaxY) + 0.02;
    const vol = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 6, 12, Math.PI * 1.2), brassMat);
    vol.position.set(vx, swMaxY + 0.10, vz);
    vol.rotation.z = sgn > 0 ? -0.35 : Math.PI + 0.35;
    detailGroup.add(vol);
  }

  // 3e Lanterne Royale Centrale clonée sur LanternL (même proportion & même cage ciselée, 0 gros cylindre flottant!)
  const lnL = root.getObjectByName('LanternL');
  if (!root.getObjectByName('LanternC') && lnL) {
    const lnC = lnL.clone(true);
    lnC.name = 'LanternC';
    lnC.position.set(0, lnL.position.y + 0.16, lnL.position.z + 0.06);
    lnC.scale.multiplyScalar(1.08);
    lnC.traverse((ch) => {
      if (ch.name) ch.name = ch.name.replace('LanternL', 'LanternC');
    });
    root.add(lnC);
  }

  // 3. SABORDS DE CANONS CALÉS AU MILLIMÈTRE SUR LA COQUE + VOLETS RELEVÉS (ref_4!)
  const stripeBB = hullStripeMesh?.geometry?.boundingBox;
  const stripeMidY = stripeBB ? (stripeBB.min.y + stripeBB.max.y) * 0.52 : 1.04;

  const cannonNodes = [];
  root.traverse((o) => {
    if (/^Cannon[LR]_\d+$/.test(o.name)) cannonNodes.push(o);
  });

  for (const cn of cannonNodes) {
    const isStbd = cn.name.startsWith('CannonR_');
    const sgn = isStbd ? 1 : -1;
    const cz = cn.position.z;
    const cy = stripeMidY;
    const hullX = sgn * (sampleHullHalfWidthAt(hullStripeMesh || hullMainMesh, cz, cy) + 0.015);

    const frameW = 0.52;
    const frameH = 0.44;
    // Cadre de sabord en chêne sombre + fin liston doré haut/bas
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.052, frameW), darkWoodMat);
    topBar.position.set(hullX, cy + frameH * 0.5, cz);
    const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.052, frameW), darkWoodMat);
    botBar.position.set(hullX, cy - frameH * 0.5, cz);
    const fwdBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, frameH, 0.052), darkWoodMat);
    fwdBar.position.set(hullX, cy, cz - frameW * 0.5);
    const aftBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, frameH, 0.052), darkWoodMat);
    aftBar.position.set(hullX, cy, cz + frameW * 0.5);
    detailGroup.add(topBar, botBar, fwdBar, aftBar);

    const trimTop = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.026, frameW + 0.04), brassMat);
    trimTop.position.set(hullX + sgn * 0.035, cy + frameH * 0.5 + 0.032, cz);
    const trimBot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.026, frameW + 0.04), brassMat);
    trimBot.position.set(hullX + sgn * 0.035, cy - frameH * 0.5 - 0.032, cz);
    detailGroup.add(trimTop, trimBot);

    // Volet de sabord relevé en position de combat (+40°) avec pentures fer forgé
    const lidPivot = new THREE.Group();
    lidPivot.position.set(hullX + sgn * 0.03, cy + frameH * 0.5 + 0.02, cz);
    lidPivot.rotation.z = sgn * 1.02;
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.30, frameW - 0.06), darkWoodMat);
    lid.position.set(0, 0.15, 0);
    lidPivot.add(lid);
    if (ironMat) {
      for (const hz of [-0.12, 0.12]) {
        const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.20, 0.028), ironMat);
        hinge.position.set(0, 0.12, hz);
        lidPivot.add(hinge);
      }
    }
    detailGroup.add(lidPivot);
  }

  // 4. ÉTAIS, SOUS-BARBE DE BEAUPRÉ & FLAMMES DE SIGNAUX NAVALS (ref_4!)
  if (ropeMat) {
    const bobA = new THREE.Vector3(0, 0.22, bowZ + 0.35);
    const bobB = new THREE.Vector3(0, 2.55, bowZ - 2.25);
    const bob = makeTube(bobA, bobB, 0.022, ropeMat, 5);
    if (bob) detailGroup.add(bob);

    const mainSail = root.getObjectByName('Sail_0_1') || root.getObjectByName('Sail_1_1');
    const foreSail = root.getObjectByName('Sail_1_1') || root.getObjectByName('Sail_2_1');
    if (mainSail) {
      const mTop = new THREE.Vector3(0, mainSail.position.y + 1.35, mainSail.position.z);
      for (const sgn of [-1, 1]) {
        const bs = makeTube(
          mTop,
          new THREE.Vector3(sgn * hullHalfW * 0.86, sternTopY - 0.15, Math.min(sternZ - 0.6, mainSail.position.z + 2.8)),
          0.016,
          ropeMat,
          4
        );
        if (bs) detailGroup.add(bs);
      }
      if (foreSail && foreSail !== mainSail) {
        const fTop = new THREE.Vector3(0, foreSail.position.y + 1.15, foreSail.position.z);
        const stay = makeTube(mTop, fTop, 0.019, ropeMat, 5);
        if (stay) detailGroup.add(stay);
      }

      const pMats = getSignalPennantMaterials();
      const penMat = file === 'ship_brigantine.glb' ? pMats.royal : pMats.gold;
      const penGeo = new THREE.PlaneGeometry(0.86, 0.32, 8, 2);
      penGeo.translate(0.43, 0, 0);
      const pen = new THREE.Mesh(penGeo, penMat);
      pen.name = 'Flag_SignalPennant';
      pen.position.set(0.08, mainSail.position.y + 0.92, mainSail.position.z + 0.06);
      pen.rotation.y = Math.PI * 0.5;
      root.add(pen);
    }
  }

  root.add(detailGroup);
}
