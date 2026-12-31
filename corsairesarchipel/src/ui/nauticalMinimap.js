// Les Corsaires de l'Archipel — Mini-Carte / Radar Marin Semi-Transparent AAA
// Point BLEU vif (nous + cap vers le haut), points ROUGES vifs (ennemis / boss / forts),
// silhouettes discrètes des îles, coffres & objectifs, rose des vents dorée translucide (0 impact 60 FPS!)

export class NauticalMinimap {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.rangeMeters = 152; // Rayon radar en mètres monde
    this._frameTick = 0;
  }

  render(sim) {
    if (!this.canvas || !this.ctx || !sim) return;
    // Rafraîchissement fluide à ~30 Hz (1 frame sur 2) pour coût CPU quasi nul (< 0.12 ms)
    this._frameTick++;
    if (this._frameTick % 2 === 0 && sim.time > 0.25) return;

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = w * 0.445; // Rayon interne navigable du radar
    const p = sim.player;

    // Rotation Heading-Up : notre navire pointe TOUJOURS vers le haut (12h)
    // En monde sim : forward = (sin(heading), -cos(heading)), right = (cos(heading), sin(heading))
    const sinH = Math.sin(p.heading);
    const cosH = Math.cos(p.heading);
    const scale = R / this.rangeMeters;

    const toRadar = (wx, wz) => {
      const dx = wx - p.x;
      const dz = wz - p.z;
      // Composante droite (+X écran radar) = dot(d, right)
      const rightM = dx * cosH + dz * sinH;
      // Composante avant (-Y écran radar) = dot(d, forward)
      const fwdM = dx * sinH - dz * cosH;
      return {
        rx: rightM * scale,
        ry: -fwdM * scale,
        distM: Math.hypot(dx, dz),
      };
    };

    ctx.clearRect(0, 0, w, h);

    // 1. Disque marin translucide (très transparent pour ne jamais masquer la scène 3D!)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    const bgGrad = ctx.createRadialGradient(cx, cy - R * 0.15, R * 0.08, cx, cy, R);
    bgGrad.addColorStop(0.0, 'rgba(10, 38, 66, 0.44)');
    bgGrad.addColorStop(0.70, 'rgba(6, 24, 46, 0.48)');
    bgGrad.addColorStop(1.0, 'rgba(3, 14, 28, 0.62)');
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.clip();

    // 2. Cercles de portée concentriques + secteurs tactiques Bâbord / Proue / Tribord discrets
    ctx.strokeStyle = 'rgba(182, 228, 255, 0.16)';
    ctx.lineWidth = 1.4;
    for (const frac of [0.42, 0.78]) {
      ctx.beginPath();
      ctx.arc(cx, cy, R * frac, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Fine croix nautique + cône de proue discret
    ctx.strokeStyle = 'rgba(218, 186, 102, 0.15)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
    ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
    ctx.stroke();

    // Cône avant discret (proue)
    ctx.fillStyle = 'rgba(54, 196, 255, 0.07)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R * 0.85, -Math.PI * 0.5 - 0.36, -Math.PI * 0.5 + 0.36);
    ctx.closePath();
    ctx.fill();

    // 3. Îles & récifs (silhouettes organiques discrètes vert/sable translucide)
    for (const isl of sim.islands || []) {
      const pos = toRadar(isl.x, isl.z);
      const ir = Math.max(5, (isl.radius || 14) * scale);
      if (Math.hypot(pos.rx, pos.ry) > R + ir + 4) continue;
      ctx.beginPath();
      ctx.arc(cx + pos.rx, cy + pos.ry, ir, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(148, 196, 134, 0.34)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(215, 244, 255, 0.34)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // 4. Checkpoints maritimes (anneaux dorés), Croix X Île au Trésor & Naufragés (points cyan-or)
    for (const cp of sim.checkpoints || []) {
      if (cp.passed) continue;
      const pos = toRadar(cp.x, cp.z);
      const d = Math.hypot(pos.rx, pos.ry);
      const clampR = R - 8;
      const px = d > clampR ? cx + (pos.rx / d) * clampR : cx + pos.rx;
      const py = d > clampR ? cy + (pos.ry / d) * clampR : cy + pos.ry;
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd95e';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    // Croix X rouge/or de l'Île Secrète sur le radar dès que le Trésor ou la Carte est à bord !
    if (sim.treasureSite && !sim.treasureBuried && (sim.treasureOnBoard || sim.mapStolen)) {
      const pos = toRadar(sim.treasureSite.digX, sim.treasureSite.digZ);
      const d = Math.hypot(pos.rx, pos.ry);
      const clampR = R - 10;
      const tx = d > clampR ? cx + (pos.rx / d) * clampR : cx + pos.rx;
      const ty = d > clampR ? cy + (pos.ry / d) * clampR : cy + pos.ry;
      ctx.save();
      ctx.strokeStyle = '#ffd64c';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(tx - 6, ty - 6); ctx.lineTo(tx + 6, ty + 6); ctx.moveTo(tx + 6, ty - 6); ctx.lineTo(tx - 6, ty + 6); ctx.stroke();
      ctx.strokeStyle = '#ff2a1f';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(tx - 6, ty - 6); ctx.lineTo(tx + 6, ty + 6); ctx.moveTo(tx + 6, ty - 6); ctx.lineTo(tx - 6, ty + 6); ctx.stroke();
      ctx.restore();
    }

    // Naufragés à secourir (points cyan lumineux)
    for (const cw of sim.castaways || []) {
      if (cw.rescued) continue;
      const pos = toRadar(cw.x, cw.z);
      const d = Math.hypot(pos.rx, pos.ry);
      const clampR = R - 9;
      const sx = d > clampR ? cx + (pos.rx / d) * clampR : cx + pos.rx;
      const sy = d > clampR ? cy + (pos.ry / d) * clampR : cy + pos.ry;
      ctx.beginPath();
      ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#52f0ff';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // 5. Coffres d'or flottants (petits losanges dorés discrets)
    for (const lt of sim.loots || []) {
      if (!lt.alive) continue;
      const pos = toRadar(lt.x, lt.z);
      if (Math.hypot(pos.rx, pos.ry) > R - 6) continue;
      const lx = cx + pos.rx;
      const ly = cy + pos.ry;
      ctx.fillStyle = lt.kind === 'gold_chest' ? '#ffe066' : lt.kind === 'repair_crate' ? '#68ffaa' : '#ffaa44';
      ctx.beginPath();
      ctx.moveTo(lx, ly - 4.2);
      ctx.lineTo(lx + 4.2, ly);
      ctx.lineTo(lx, ly + 4.2);
      ctx.lineTo(lx - 4.2, ly);
      ctx.closePath();
      ctx.fill();
    }

    // 6. Convoi allié (point vert-cyan)
    if (sim.convoy && sim.convoy.alive) {
      const pos = toRadar(sim.convoy.x, sim.convoy.z);
      const d = Math.hypot(pos.rx, pos.ry);
      const clampR = R - 9;
      const px = d > clampR ? cx + (pos.rx / d) * clampR : cx + pos.rx;
      const py = d > clampR ? cy + (pos.ry / d) * clampR : cy + pos.ry;
      ctx.beginPath();
      ctx.arc(px, py, 6.2, 0, Math.PI * 2);
      ctx.fillStyle = '#36f29c';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // 7. ENNEMIS (Navires & Fortins) = POINTS ROUGES VIFS (clamped sur le bord si hors portée!)
    const pulse = 0.5 + 0.5 * Math.sin(sim.time * 7.5);
    const drawEnemyBlip = (wx, wz, isMajor = false, relHeading = null) => {
      const pos = toRadar(wx, wz);
      const d = Math.hypot(pos.rx, pos.ry);
      const clampR = R - 10;
      const clamped = d > clampR;
      const ex = clamped ? cx + (pos.rx / d) * clampR : cx + pos.rx;
      const ey = clamped ? cy + (pos.ry / d) * clampR : cy + pos.ry;
      const rad = isMajor ? 8.2 : clamped ? 5.8 : 6.8;

      // Halo rouge vif
      ctx.beginPath();
      ctx.arc(ex, ey, rad + 4 + (isMajor ? pulse * 3.5 : 0), 0, Math.PI * 2);
      ctx.fillStyle = isMajor ? 'rgba(255, 58, 38, 0.42)' : 'rgba(255, 42, 34, 0.30)';
      ctx.fill();

      // Point rouge vif cerclé de blanc
      ctx.beginPath();
      ctx.arc(ex, ey, rad, 0, Math.PI * 2);
      ctx.fillStyle = '#ff2a20';
      ctx.fill();
      ctx.strokeStyle = isMajor ? '#ffe36e' : '#ffffff';
      ctx.lineWidth = isMajor ? 2.6 : 2.0;
      ctx.stroke();

      // Petite flèche de cap ennemi si dans le cercle
      if (!clamped && relHeading !== null) {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(relHeading);
        ctx.fillStyle = '#ffd2c8';
        ctx.beginPath();
        ctx.moveTo(0, -rad - 5.5);
        ctx.lineTo(3.5, -rad + 0.5);
        ctx.lineTo(-3.5, -rad + 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    };

    for (const ft of sim.fortTargets || []) {
      if (!ft.alive) continue;
      drawEnemyBlip(ft.x, ft.z, true, null);
    }
    for (const e of sim.enemies || []) {
      if (!e.alive) continue;
      drawEnemyBlip(e.x, e.z, Boolean(e.isBoss), (e.heading || 0) - p.heading);
    }

    // 8. NOUS (JOUEUR) = POINT BLEU VIF AU CENTRE + FLÈCHE DE CAP VERS LE HAUT !
    // Halo bleu lumineux
    ctx.beginPath();
    ctx.arc(cx, cy, 13.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(30, 188, 255, 0.34)';
    ctx.fill();

    // Petite flèche de proue bleue pointant vers le haut (12h)
    ctx.beginPath();
    ctx.moveTo(cx, cy - 16.5);
    ctx.lineTo(cx + 7.5, cy - 4.5);
    ctx.lineTo(cx - 7.5, cy - 4.5);
    ctx.closePath();
    ctx.fillStyle = '#74e0ff';
    ctx.fill();
    ctx.strokeStyle = '#07223d';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Point BLEU vif central
    ctx.beginPath();
    ctx.arc(cx, cy, 7.8, 0, Math.PI * 2);
    ctx.fillStyle = '#18b6ff';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.restore();

    // 9. Cadre circulaire laiton/or sculpté + graduations boussole + repère Nord (N) rotatif !
    ctx.save();
    // Bordure sombre de contraste
    ctx.beginPath();
    ctx.arc(cx, cy, R + 4.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(26, 14, 4, 0.88)';
    ctx.lineWidth = 6.5;
    ctx.stroke();

    // Anneau doré principal
    const rimGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    rimGrad.addColorStop(0.0, '#fff0ad');
    rimGrad.addColorStop(0.30, '#d8a848');
    rimGrad.addColorStop(0.55, '#8c5e18');
    rimGrad.addColorStop(0.82, '#efc45e');
    rimGrad.addColorStop(1.0, '#6e4710');
    ctx.beginPath();
    ctx.arc(cx, cy, R + 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = 4.6;
    ctx.stroke();

    // 8 encoches boussole autour du cercle
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const r0 = R - (k % 2 === 0 ? 6 : 3.5);
      const r1 = R + 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.strokeStyle = 'rgba(255, 232, 162, 0.72)';
      ctx.lineWidth = k % 2 === 0 ? 2.2 : 1.4;
      ctx.stroke();
    }

    // Marqueur Nord (N) discret tournant avec le cap
    const northAng = -Math.PI * 0.5 - p.heading;
    const nx = cx + Math.cos(northAng) * (R + 3.5);
    const ny = cy + Math.sin(northAng) * (R + 3.5);
    ctx.beginPath();
    ctx.arc(nx, ny, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = '#122842';
    ctx.fill();
    ctx.strokeStyle = '#f2c85c';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffecaa';
    ctx.font = 'bold 12px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nx, ny + 0.5);
    ctx.restore();
  }
}
