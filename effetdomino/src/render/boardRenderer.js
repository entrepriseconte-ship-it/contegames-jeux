/**
 * Moteur de rendu 2.5D Pixar HiDPI 4K — L'EFFET DOMINO (CONTE GAMES STUDIO)
 * - Zéro effet "feuille de papier" (jamais de scaleX vers 0 !)
 * - Plateau octogonal bois de noyer (Ateliers 1, 3, 5) & feutrine bleu pétrole sculptée (Ateliers 2, 4)
 * - Utilise les 6 sprites Pixar détourés + dominos 3D extrudés ombrés + 5 skins Atelier
 * - Diorama animé 60 FPS sur l'écran d'accueil (fidèle ref1_accueil_domino.webp)
 * - Décors vivants : poussières dorées dans les rayons, engrenages, arcs bleus d'aimant, particules d'or
 */

import { BOARD_W, BOARD_H, DEG } from '../sim/dominoPhysics.js';

export class SpriteBank {
  constructor() {
    this.images = {};
    this.ready = false;
  }

  async loadAll() {
    const map = {
      chest_closed: './assets/sprites/chest_closed.webp',
      chest_open: './assets/sprites/chest_open.webp',
      bell_arch: './assets/sprites/bell_arch.webp',
      lantern: './assets/sprites/lantern.webp',
      magnet: './assets/sprites/magnet.webp',
      songbird: './assets/sprites/songbird.webp'
    };
    await Promise.all(
      Object.entries(map).map(([k, src]) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => { this.images[k] = img; resolve(); };
          img.onerror = () => resolve();
          img.src = src;
        })
      )
    );
    this.ready = true;
  }

  get(name) {
    return this.images[name] || null;
  }
}

export class BoardRenderer {
  constructor(canvas, spriteBank) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.sprites = spriteBank;
    this.dpr = 1;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.time = 0;

    // Particules d'ambiance & d'impact
    this.dust = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 73) % BOARD_W,
      y: (i * 119) % BOARD_H,
      r: 1.2 + (i % 3) * 0.9,
      vx: 5 + (i % 4) * 3,
      vy: -4 - (i % 3) * 2.5,
      phase: i * 0.7
    }));
    this.sparks = [];

    // État du diorama d'accueil animé 60 FPS
    this.homeTimer = 0;
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width));
    const cssH = Math.max(1, Math.round(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const targetW = Math.round(cssW * this.dpr);
    const targetH = Math.round(cssH * this.dpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
    const sx = cssW / BOARD_W;
    const sy = cssH / BOARD_H;
    this.scale = Math.min(sx, sy);
    this.offsetX = (cssW - BOARD_W * this.scale) * 0.5;
    this.offsetY = (cssH - BOARD_H * this.scale) * 0.5;
  }

  screenToBoard(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    return {
      x: (lx - this.offsetX) / this.scale,
      y: (ly - this.offsetY) / this.scale
    };
  }

  spawnSparks(x, y, color = '#ffd973', count = 14) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const sp = 55 + Math.random() * 130;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 28,
        life: 0.55 + Math.random() * 0.4,
        maxLife: 0.95,
        r: 2.2 + Math.random() * 2.8,
        color
      });
    }
  }

  updateParticles(dt) {
    this.time += dt;
    for (const d of this.dust) {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.x > BOARD_W + 10) d.x = -10;
      if (d.y < -10) d.y = BOARD_H + 10;
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const p = this.sparks[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 170 * dt;
      p.life -= dt;
      if (p.life <= 0) this.sparks.splice(i, 1);
    }
  }

  /**
   * Scène interactive animée 60 FPS pour l'écran d'accueil (fidèle ref1_accueil_domino.webp)
   */
  renderHomeDiorama(dt, skin) {
    this.updateParticles(dt);
    this.homeTimer = (this.homeTimer + dt) % 5.6;

    const ctx = this.ctx;
    const w = this.canvas.width / this.dpr;
    const h = this.canvas.height / this.dpr;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, w, h);

    // Rayons de soleil chauds venant de la fenêtre en haut à gauche
    const rayGrad = ctx.createLinearGradient(0, 0, w * 0.72, h * 0.78);
    rayGrad.addColorStop(0, 'rgba(255, 232, 160, 0.22)');
    rayGrad.addColorStop(0.55, 'rgba(255, 212, 125, 0.08)');
    rayGrad.addColorStop(1, 'rgba(255, 212, 125, 0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.52, 0);
    ctx.lineTo(w * 0.92, h * 0.76);
    ctx.lineTo(w * 0.14, h * 0.85);
    ctx.closePath();
    ctx.fill();

    // Transformation centrée sur la table de l'établi en bois (fidèle ref1_accueil_domino.webp)
    const isLandscape = w > h * 1.1;
    const sc = isLandscape ? Math.min(1.02, w / 680, h / 420) : Math.min(0.88, w / 460, h / 420);
    ctx.save();
    ctx.translate(w * 0.5, isLandscape ? h * 0.56 : h * 0.62);
    ctx.scale(sc, sc);

    // Engrenages en laiton qui tournent doucement en arrière-plan
    this._drawGearShape(ctx, 118, -42, 42, this.time * 0.7, true);
    this._drawGearShape(ctx, 174, -18, 25, -this.time * 1.15, true);

    // Rampe en bois + bille chromée animée à gauche
    const ballT = Math.max(0, Math.min(1, (this.homeTimer - 0.15) / 0.85));
    this._drawRampShape(ctx, -185, -32, 108, 28, 24);
    const bx = -224 + ballT * 78;
    const by = -48 + ballT * 34;
    this._drawSteelBall(ctx, bx, by, 14, 0);

    // Courbe de 11 dominos 3D colorés qui tombent en chaîne en boucle !
    const domCount = 11;
    for (let i = 0; i < domCount; i++) {
      const t = i / (domCount - 1);
      const angCurve = Math.PI * 0.92 - t * Math.PI * 0.88;
      const dx = -12 + Math.cos(angCurve) * 145;
      const dy = 20 + Math.sin(angCurve) * 64;
      const dirDeg = ((angCurve - Math.PI * 0.5) / DEG);
      const startFall = 0.88 + i * 0.17;
      const fp = this.homeTimer < 4.85
        ? Math.max(0, Math.min(1, (this.homeTimer - startFall) / 0.34))
        : Math.max(0, 1 - (this.homeTimer - 4.85) / 0.65);

      this._drawDomino3D(ctx, {
        x: dx,
        y: dy,
        angle: dirDeg,
        fallDir: dirDeg,
        fallProgress: fp,
        type: 'domino',
        colorIndex: i % 3
      }, skin, false, false);
    }

    // Coffre doré à droite qui s'ouvre et scintille quand la vague arrive !
    const chestOpen = this.homeTimer >= 2.75 && this.homeTimer < 4.95;
    const chestImg = this.sprites.get(chestOpen ? 'chest_open' : 'chest_closed');
    // Halo doré chaud
    const glowA = chestOpen ? 0.58 + Math.sin(this.time * 7) * 0.14 : 0.22;
    const gRad = ctx.createRadialGradient(178, 12, 8, 178, 12, chestOpen ? 92 : 56);
    gRad.addColorStop(0, `rgba(255, 224, 118, ${glowA})`);
    gRad.addColorStop(1, 'rgba(255, 200, 80, 0)');
    ctx.fillStyle = gRad;
    ctx.beginPath();
    ctx.arc(178, 12, chestOpen ? 92 : 56, 0, Math.PI * 2);
    ctx.fill();

    if (chestImg) {
      const cw = 112;
      const ch = cw * (chestImg.height / chestImg.width);
      ctx.drawImage(chestImg, 178 - cw / 2, 26 - ch / 2, cw, ch);
    }

    // Étincelles dorées au-dessus du coffre ouvert
    if (chestOpen) {
      for (let s = 0; s < 8; s++) {
        const st = (this.time * 1.8 + s * 0.45) % 1;
        const sx = 178 + Math.sin(s * 2.1 + this.time * 3) * 34;
        const sy = 14 - st * 58;
        ctx.fillStyle = `rgba(255, 240, 160, ${(1 - st) * 0.95})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2 + (1 - st) * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();

    // Poussières d'or vivantes sur toute la scène
    for (const d of this.dust) {
      const px = (d.x / BOARD_W) * w;
      const py = (d.y / BOARD_H) * h;
      const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(this.time * 2.2 + d.phase));
      ctx.fillStyle = `rgba(255, 232, 155, ${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /**
   * Rendu complet du plateau 2.5D en préparation et en réaction en chaîne
   */
  renderGame(dt, state) {
    this.updateParticles(dt);
    const {
      level,
      workshop,
      sim,
      placedPieces,
      selectedId,
      dragPreview,
      showGuides,
      skin,
      i18n
    } = state;
    this._i18n = i18n || null;

    const ctx = this.ctx;
    const cssW = this.canvas.width / this.dpr;
    const cssH = this.canvas.height / this.dpr;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    ctx.save();
    ctx.translate(this.offsetX, this.offsetY);
    ctx.scale(this.scale, this.scale);

    // 1) Scène ouverte plein écran sur le lieu Pixar 4K (ZÉRO plateau marron opaque !)
    this._drawOpenPlayfieldOverlay(ctx, level.goal.type === 'switches', i18n);

    // 2) Emplacements guidés doux sur N1–N5 (fidèle ref2, sans montrer la solution au-delà de N5)
    if (!sim && level.guidedSlots && level.guidedSlots.length > 0) {
      this._drawGuidedSlots(ctx, level.guidedSlots, placedPieces);
    }

    // 3) Tuyaux en laiton reliant les interrupteurs aux portes cadenassées (fidèle ref4)
    const items = sim ? sim.items : [...level.fixed, ...placedPieces];
    const gates = sim ? sim.gates : (level.gates || []);
    const goalObj = sim ? sim.goal : level.goal;
    this._drawSwitchPipes(ctx, items, gates, goalObj);

    // 4) Obstacles 3D thématiques adaptés au lieu (livres, règles, blocs jouets, bois sculpté)
    const walls = sim ? sim.walls : (level.walls || []);
    const obstacleTheme = (level.room && level.room.obstacleTheme) || 'book';
    for (let wi = 0; wi < walls.length; wi++) {
      this._drawWall(ctx, walls[wi], obstacleTheme, wi);
    }

    // 5) Portes cadenassées (ref4)
    for (const g of gates) {
      this._drawGate(ctx, g, goalObj.type === 'switches');
    }

    // 6) Rampes (au sol sous les billes)
    for (const it of items) {
      if (it.type === 'ramp') {
        const isSel = !sim && it.id === selectedId;
        this._drawRampShape(ctx, it.x, it.y, it.length || 118, it.width || 34, it.angle, isSel);
      }
    }

    // 7) Objectif final (Coffre, Cloche, Lanterne, Clé, Oiseau Automate, Grande Machine)
    this._drawGoal(ctx, goalObj);

    // 8) Éléments interactifs triés par Y pour une vraie perspective 2.5D !
    const drawable = items
      .filter((it) => it.type !== 'ramp')
      .slice()
      .sort((a, b) => a.y - b.y);

    for (const it of drawable) {
      const isSel = !sim && it.id === selectedId;
      if (isSel && showGuides) {
        this._drawSelectionGuide(ctx, it);
      }
      if (it.type === 'start' || it.type === 'domino' || it.type === 'heavy_domino' || it.type === 'split_domino') {
        this._drawDomino3D(ctx, it, skin, isSel, it.type === 'start');
      } else if (it.type === 'ball') {
        this._drawSteelBall(ctx, it.x, it.y, it.radius || 16, it.z || 0, it.heavy);
      } else if (it.type === 'lever') {
        this._drawLever(ctx, it);
      } else if (it.type === 'spring') {
        this._drawSpring(ctx, it, isSel);
      } else if (it.type === 'seesaw') {
        this._drawSeesaw(ctx, it);
      } else if (it.type === 'magnet') {
        this._drawMagnet(ctx, it, isSel);
      } else if (it.type === 'switch') {
        this._drawSwitch(ctx, it, i18n);
      } else if (it.type === 'gear') {
        this._drawGearShape(ctx, it.x, it.y, it.radius || 30, it.rotAngle || (this.time * 0.2), false);
      }
    }

    // 9) Arcs électriques bleus des aimants en action (fidèle ref4)
    if (sim && sim.magnetArcs.length > 0) {
      for (const arc of sim.magnetArcs) {
        this._drawElectricArc(ctx, arc.x1, arc.y1 - 14, arc.x2, arc.y2, arc.strength);
      }
    }

    // 10) Fantôme de placement pendant le glisser-déposer
    if (!sim && dragPreview) {
      ctx.save();
      ctx.globalAlpha = dragPreview.valid ? 0.78 : 0.45;
      if (dragPreview.type === 'ramp') {
        this._drawRampShape(ctx, dragPreview.x, dragPreview.y, 118, 34, dragPreview.angle, true);
      } else if (dragPreview.type === 'spring') {
        this._drawSpring(ctx, dragPreview, true);
      } else if (dragPreview.type === 'magnet') {
        this._drawMagnet(ctx, dragPreview, true);
      } else {
        this._drawDomino3D(ctx, { ...dragPreview, fallProgress: 0, colorIndex: 1, isPlayer: true }, skin, true, false);
      }
      if (!dragPreview.valid) {
        ctx.strokeStyle = '#ff4a3a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(dragPreview.x, dragPreview.y, 26, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 11) Marqueur doux du point d'arrêt en cas d'échec
    if (sim && sim.finished && !sim.won && sim.lastActivePos) {
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 6);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 110, 82, ${0.55 + pulse * 0.4})`;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(sim.lastActivePos.x, sim.lastActivePos.y, 28 + pulse * 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 12) Étincelles & poussières dorées vivantes
    for (const p of this.sparks) {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.4 + 0.6 * a), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const d of this.dust) {
      const a = 0.16 + 0.24 * (0.5 + 0.5 * Math.sin(this.time * 2 + d.phase));
      ctx.fillStyle = `rgba(255, 232, 164, ${a})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    ctx.restore();
  }

  _octagonPath(ctx, x, y, w, h, cut) {
    ctx.beginPath();
    ctx.moveTo(x + cut, y);
    ctx.lineTo(x + w - cut, y);
    ctx.lineTo(x + w, y + cut);
    ctx.lineTo(x + w, y + h - cut);
    ctx.lineTo(x + w - cut, y + h);
    ctx.lineTo(x + cut, y + h);
    ctx.lineTo(x, y + h - cut);
    ctx.lineTo(x, y + cut);
    ctx.closePath();
  }

  /**
   * Zone de jeu OUVERTE directement sur le décor Pixar 4K (Chambre, Cuisine, École, Bibliothèque...)
   * Supprime totalement le gros plateau marron plat !
   * Ne trace que de délicates cornières dorées discrètes sur les 4 coins + plaque DÉPART si niveau symétrique.
   */
  _drawOpenPlayfieldOverlay(ctx, hasStartPlaque, i18n) {
    const bx = 40, by = 56, bw = BOARD_W - 80, bh = BOARD_H - 112;
    const arm = 26;

    ctx.save();
    // Très léger liseré lumineux semi-transparent pour situer la limite jouable sans rien masquer
    ctx.strokeStyle = 'rgba(255, 232, 168, 0.24)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([8, 10]);
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 18);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4 délicates cornières dorées sculptées aux angles de la zone active
    const corners = [
      [bx, by, 1, 1],
      [bx + bw, by, -1, 1],
      [bx, by + bh, 1, -1],
      [bx + bw, by + bh, -1, -1]
    ];
    for (const [cx, cy, sx, sy] of corners) {
      ctx.strokeStyle = 'rgba(245, 206, 110, 0.72)';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + sx * arm, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * arm);
      ctx.stroke();

      ctx.fillStyle = '#ffe599';
      ctx.beginPath();
      ctx.arc(cx + sx * 5, cy + sy * 5, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Plaque laiton DÉPART en bas pour les niveaux symétriques (ref4)
    if (hasStartPlaque && i18n) {
      ctx.fillStyle = 'rgba(18, 52, 64, 0.92)';
      ctx.strokeStyle = '#e5b34f';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(BOARD_W / 2 - 58, BOARD_H - 64, 116, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe9b2';
      ctx.font = '800 13px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(i18n.t('start_plate'), BOARD_W / 2, BOARD_H - 50);
    }
    ctx.restore();
  }

  _drawGuidedSlots(ctx, slots, placedPieces) {
    for (const s of slots) {
      const filled = placedPieces.some((p) => Math.hypot(p.x - s.x, p.y - s.y) < 28);
      if (filled) continue;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle * DEG);
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 3.5);
      ctx.strokeStyle = `rgba(255, 224, 130, ${0.52 + pulse * 0.35})`;
      ctx.fillStyle = `rgba(255, 224, 130, ${0.12 + pulse * 0.08})`;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.roundRect(-12, -20, 24, 40, 6);
      ctx.fill();
      ctx.stroke();
      // Petite flèche directionnelle dans le slot
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255, 232, 155, 0.85)';
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-2, -6);
      ctx.lineTo(-2, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  _drawSwitchPipes(ctx, items, gates, goal) {
    const switches = items.filter((i) => i.type === 'switch');
    if (!switches.length) return;
    for (const sw of switches) {
      const gate = gates.find((g) => g.id === sw.gateId) || gates[0] || goal;
      if (!gate) continue;
      ctx.save();
      const midY = Math.min(sw.y, gate.y) - 26;
      // Tuyau laiton épais ombré
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(sw.x, sw.y - 12);
      ctx.lineTo(sw.x, midY);
      ctx.lineTo(gate.x, midY);
      ctx.lineTo(gate.x, gate.y);

      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.lineWidth = 12;
      ctx.stroke();

      ctx.strokeStyle = sw.triggered ? '#ffdb73' : '#9c7129';
      ctx.lineWidth = 8;
      ctx.stroke();

      ctx.strokeStyle = sw.triggered ? '#fff6cf' : '#e5b34f';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }
  }

  /**
   * Obstacles 3D crédibles et thématiques selon le lieu (livres reliés, règles graduées, blocs jouets, bois sculpté)
   */
  _drawWall(ctx, w, theme = 'book', idx = 0) {
    ctx.save();
    const x = w.x - w.w / 2;
    const y = w.y - w.h / 2;
    const depth = 12;

    // Ombre portée douce réaliste sur la table/tapis
    ctx.fillStyle = 'rgba(10, 6, 3, 0.42)';
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 10, w.w + 2, w.h + 4, 6);
    ctx.fill();

    if (theme === 'ruler') {
      // Règle d'écolier en bois clair verni + bord laiton + graduations
      ctx.fillStyle = '#7d4d20';
      ctx.beginPath();
      ctx.roundRect(x, y + 4, w.w, w.h + 2, 5);
      ctx.fill();
      const rg = ctx.createLinearGradient(x, y - 6, x, y + w.h);
      rg.addColorStop(0, '#f2cf8c');
      rg.addColorStop(1, '#c9944c');
      ctx.fillStyle = rg;
      ctx.strokeStyle = '#75461b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y - 6, w.w, w.h, 5);
      ctx.fill();
      ctx.stroke();
      // Bord biseauté laiton + graduations
      ctx.fillStyle = '#e5b34f';
      ctx.fillRect(x + 3, y - 5, w.w - 6, 4);
      ctx.strokeStyle = '#4f2c10';
      ctx.lineWidth = 1.4;
      for (let tx = x + 10; tx < x + w.w - 8; tx += 10) {
        const tall = ((tx - x) % 20 === 0) ? 9 : 5;
        ctx.beginPath();
        ctx.moveTo(tx, y - 1);
        ctx.lineTo(tx, y - 1 + tall);
        ctx.stroke();
      }
    } else if (theme === 'toy_block') {
      // Cale en bois jouet peint (rouge corail / bleu pétrole / bois naturel)
      const cols = [
        { top: '#e35d4b', mid: '#c4392b', side: '#7d1e15' },
        { top: '#2f8fa3', mid: '#176273', side: '#0b3844' },
        { top: '#f2c15a', mid: '#d4962c', side: '#8a5911' }
      ];
      const c = cols[idx % cols.length];
      ctx.fillStyle = c.side;
      ctx.beginPath();
      ctx.roundRect(x, y + 3, w.w, w.h + 3, 7);
      ctx.fill();
      const bg = ctx.createLinearGradient(x, y - 8, x, y + w.h);
      bg.addColorStop(0, c.top);
      bg.addColorStop(1, c.mid);
      ctx.fillStyle = bg;
      ctx.strokeStyle = 'rgba(255, 244, 214, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y - 8, w.w, w.h, 7);
      ctx.fill();
      ctx.stroke();
      // Reflet bois doux
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.roundRect(x + 6, y - 5, w.w - 12, 5, 3);
      ctx.fill();
    } else if (theme === 'book') {
      // Livre relié ancien épais (tranche crème de pages visible devant + couverture cuir dorée)
      const covers = [
        { top: '#8f2924', dark: '#541411' },
        { top: '#185463', dark: '#0b2d36' }
      ];
      const cov = covers[idx % covers.length];
      // Tranche de pages crème devant
      ctx.fillStyle = '#efe3c6';
      ctx.strokeStyle = '#9c8762';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x + 2, y + 2, w.w - 4, w.h + 4, 4);
      ctx.fill();
      ctx.stroke();
      // Lignes fines des pages
      ctx.strokeStyle = 'rgba(120, 95, 60, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 6, y + w.h); ctx.lineTo(x + w.w - 6, y + w.h);
      ctx.moveTo(x + 6, y + w.h + 3); ctx.lineTo(x + w.w - 6, y + w.h + 3);
      ctx.stroke();
      // Couverture cuir supérieure
      const cg = ctx.createLinearGradient(x, y - depth, x, y + w.h);
      cg.addColorStop(0, cov.top);
      cg.addColorStop(1, cov.dark);
      ctx.fillStyle = cg;
      ctx.strokeStyle = '#e5b34f';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(x, y - 9, w.w, w.h, 5);
      ctx.fill();
      ctx.stroke();
      // Filet doré décoratif sur la reliure
      ctx.strokeStyle = 'rgba(245, 210, 115, 0.72)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(x + 7, y - 4, w.w - 14, w.h - 10, 3);
      ctx.stroke();
    } else {
      // Planche / bloc de bois massif verni biseauté avec coins laiton
      ctx.fillStyle = '#472510';
      ctx.beginPath();
      ctx.roundRect(x, y + 3, w.w, w.h + 3, 6);
      ctx.fill();
      const g = ctx.createLinearGradient(x, y - 8, x, y + w.h);
      g.addColorStop(0, '#ba7c47');
      g.addColorStop(0.5, '#8c5328');
      g.addColorStop(1, '#5c3114');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#e5b34f';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(x, y - 8, w.w, w.h, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f5d273';
      ctx.beginPath();
      ctx.arc(x + 11, y + w.h / 2 - 8, 3.2, 0, Math.PI * 2);
      ctx.arc(x + w.w - 11, y + w.h / 2 - 8, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawGate(ctx, g, isMonumental) {
    ctx.save();
    const openOffset = (g.openProgress || 0) * (g.w * 0.44);
    const x = g.x - g.w / 2;
    const y = g.y - (isMonumental ? 28 : g.h / 2);
    const h = isMonumental ? 56 : g.h + 14;

    // Arche dorée autour de la porte
    ctx.fillStyle = '#6e4716';
    ctx.strokeStyle = '#e5b34f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x - 8, y - 6, g.w + 16, h + 10, 12);
    ctx.fill();
    ctx.stroke();

    // Lueur dorée quand la porte s'ouvre
    if (g.open) {
      const gg = ctx.createRadialGradient(g.x, g.y, 4, g.x, g.y, 58);
      gg.addColorStop(0, 'rgba(255, 232, 130, 0.85)');
      gg.addColorStop(1, 'rgba(255, 210, 90, 0)');
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 58, 0, Math.PI * 2);
      ctx.fill();
    }

    // Battant gauche & droit qui s'écartent
    const halfW = g.w / 2;
    ctx.fillStyle = '#783b1c';
    ctx.strokeStyle = '#d4a348';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - openOffset, y, halfW - 1, h, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(g.x + 1 + openOffset, y, halfW - 1, h, 4);
    ctx.fill();
    ctx.stroke();

    // Cadenas rouge/or au centre tant que fermé
    if (!g.open) {
      ctx.fillStyle = '#c8372d';
      ctx.strokeStyle = '#ffd670';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(g.x - 13, y + h * 0.3, 26, 22, 6);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#ffd670';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(g.x, y + h * 0.3, 8, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSelectionGuide(ctx, it) {
    ctx.save();
    ctx.translate(it.x, it.y);
    // Anneau doré de sélection
    ctx.strokeStyle = '#ffe17d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.stroke();

    // Cône de portée / flèche directionnelle
    const rad = (it.angle || 0) * DEG;
    const reach = it.type === 'spring' ? 148 : it.type === 'ramp' ? 88 : it.type === 'magnet' ? 92 : 68;
    ctx.rotate(rad);

    if (it.type === 'split_domino') {
      for (const delta of [-40, 40]) {
        ctx.save();
        ctx.rotate(delta * DEG);
        this._drawReachArrow(ctx, reach);
        ctx.restore();
      }
    } else {
      this._drawReachArrow(ctx, reach);
    }
    ctx.restore();
  }

  _drawReachArrow(ctx, reach) {
    ctx.strokeStyle = 'rgba(255, 232, 140, 0.78)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(reach, 0);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffe17d';
    ctx.beginPath();
    ctx.moveTo(reach + 8, 0);
    ctx.lineTo(reach - 5, -7);
    ctx.lineTo(reach - 5, 7);
    ctx.closePath();
    ctx.fill();
  }

  /**
   * VRAI DOMINO 3D SOLIDE 100 % OPAQUE (algorithme du peintre + backface culling)
   * Par défaut : blanc ivoire nacré (#fcf9f0) à vrais points noirs creusés (#18181b) & trait central !
   * ZÉRO transparence, ZÉRO arête arrière visible à travers, ZÉRO effet feuille de papier !
   */
  _drawDomino3D(ctx, it, skin, isSelected, isStart) {
    const palette = (skin && skin.colors && skin.colors.length)
      ? skin.colors
      : [{ front: '#fcf9f0', side: '#dfd6c4', top: '#ffffff', shade: '#cdc2ac', pip: '#18181b', pipHighlight: '#ffffff', divider: '#3a342c' }];
    const playerCol = it.type === 'heavy_domino'
      ? { front: '#b91c1c', side: '#7f1d1d', top: '#f87171', shade: '#5c1414', pip: '#fff7d6', pipHighlight: '#ffffff', divider: '#fbbf24' }
      : { front: '#2563eb', side: '#1d4ed8', top: '#60a5fa', shade: '#172554', pip: '#fff8e1', pipHighlight: '#ffffff', divider: '#fbbf24' };
    const col = (it.isPlayer && !isStart)
      ? playerCol
      : palette[(it.colorIndex || 0) % palette.length];

    const fp = it.fallProgress || 0; // 0 debout -> 1 couché
    const rad = (it.fallDir ?? it.angle ?? 0) * DEG;
    const fx = Math.cos(rad);
    const fy = Math.sin(rad);
    const px = -fy;
    const py = fx;

    // Dimensions physiques du prisme 3D (épaisseur réelle généreuse)
    const halfT = it.type === 'heavy_domino' ? 6.8 : 5.4;
    const halfW = it.type === 'heavy_domino' ? 14.5 : 13.0;
    const H = it.type === 'heavy_domino' ? 39 : 36;
    const tilt = fp * (Math.PI * 0.47);
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    // Projection 3/4 plongeante avec léger angle caméra (14°) pour que la grande face ivoire soit toujours visible & épaisse !
    const yawCos = 0.97;
    const yawSin = 0.24;
    const project = (u, v, z) => {
      const du = u - halfT;
      const uRot = halfT + du * cosT + z * sinT;
      const zRot = Math.max(0, -du * sinT + z * cosT);
      const wx = uRot * fx + v * px;
      const wy = uRot * fy + v * py;
      const rx = wx * yawCos - wy * yawSin;
      const ry = wx * yawSin + wy * yawCos;
      return {
        x: rx,
        y: ry * 0.86 - zRot * 0.88,
        depth: ry * 0.86 + zRot * 0.48
      };
    };

    // 8 sommets du prisme rectangulaire solide
    const v000 = project(-halfT, -halfW, 0);
    const v100 = project(halfT, -halfW, 0);
    const v110 = project(halfT, halfW, 0);
    const v010 = project(-halfT, halfW, 0);
    const v001 = project(-halfT, -halfW, H);
    const v101 = project(halfT, -halfW, H);
    const v111 = project(halfT, halfW, H);
    const v011 = project(-halfT, halfW, H);

    // 5 faces extérieures orientées strictement : cross2D > 0 <=> face visible vers la caméra (100 % exact !)
    const rawFaces = [
      { id: 'front', pts: [v100, v110, v111, v101], fill: col.front, kind: 'broad' },
      { id: 'back',  pts: [v010, v000, v001, v011], fill: col.front, kind: 'broad' },
      { id: 'right', pts: [v110, v010, v011, v111], fill: col.side,  kind: 'edge'  },
      { id: 'left',  pts: [v000, v100, v101, v001], fill: col.shade, kind: 'edge'  },
      { id: 'top',   pts: [v001, v101, v111, v011], fill: col.top,   kind: 'cap'   }
    ];

    const visibleFaces = rawFaces
      .filter((f) => {
        const [p0, p1, p2] = f.pts;
        const cross = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
        return cross > 1.5;
      })
      .map((f) => ({
        ...f,
        avgDepth: (f.pts[0].depth + f.pts[1].depth + f.pts[2].depth + f.pts[3].depth) * 0.25
      }))
      .sort((a, b) => a.avgDepth - b.avgDepth);

    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.globalAlpha = 1.0;

    // 1) Ombre portée douce réaliste sur la table/tapis (s'allonge pendant la chute)
    ctx.fillStyle = 'rgba(15, 10, 6, 0.34)';
    ctx.beginPath();
    ctx.ellipse(
      fx * (5 + fp * 19) + 4,
      fy * (5 + fp * 19) + 6,
      halfW * 1.05,
      halfT + 3 + fp * 16,
      rad + Math.PI * 0.5,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // 2) Rendu 100 % OPAQUE des seules faces visibles (avec léger dégradé de lumière naturelle)
    for (const f of visibleFaces) {
      const [p0, p1, p2, p3] = f.pts;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();

      if (f.kind === 'broad') {
        const g = ctx.createLinearGradient(p3.x, p3.y, p1.x, p1.y);
        g.addColorStop(0, col.top);
        g.addColorStop(0.28, col.front);
        g.addColorStop(1, col.side);
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = f.fill;
      }
      ctx.fill();

      // Contour biseauté net & discret (doré si sélectionné)
      ctx.strokeStyle = isSelected
        ? '#f2be3d'
        : isStart && f.id === 'top'
          ? '#d99e26'
          : 'rgba(62, 50, 36, 0.42)';
      ctx.lineWidth = isSelected ? 2.2 : 1.1;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // 3) Détails sur la grande face visible (points noirs creusés, trait central, bandeau laiton ou Y)
      if (f.kind === 'broad') {
        this._drawDominoFaceDetails(ctx, f.pts, it, col, isStart);
      }

      // 4) Bandeau doré scintillant sur le sommet du domino DÉPART
      if (isStart && f.id === 'top') {
        ctx.fillStyle = '#e5b34f';
        ctx.fill();
        ctx.strokeStyle = '#8c5d12';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    // Petit repère doré discret au pied des pièces placées par le joueur en phase préparation
    if (it.isPlayer && fp === 0) {
      ctx.fillStyle = '#f2c14e';
      ctx.strokeStyle = '#5c390a';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 7, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  /** Dessine les vrais points noirs creusés + trait séparateur sur la face visible du domino 3D */
  _drawDominoFaceDetails(ctx, pts, it, col, isStart) {
    // Interpolation bilinéaire sur le quadrilatère de la face : s ∈ [0..1] largeur, t ∈ [0..1] bas->haut
    const [p0, p1, p2, p3] = pts;
    const bilerp = (s, t) => {
      const bx = p0.x + (p1.x - p0.x) * s;
      const by = p0.y + (p1.y - p0.y) * s;
      const tx = p3.x + (p2.x - p3.x) * s;
      const ty = p3.y + (p2.y - p3.y) * s;
      return { x: bx + (tx - bx) * t, y: by + (ty - by) * t };
    };

    // Ne dessine les détails que si la face a une aire projetée suffisante pour rester ultra-nette
    const wSpan = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    const hSpan = Math.hypot(p3.x - p0.x, p3.y - p0.y);
    if (wSpan < 5 || hSpan < 8) return;

    // Éclat brillant léger sur le haut gauche du domino
    const g0 = bilerp(0.12, 0.92);
    const g1 = bilerp(0.88, 0.92);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(g0.x, g0.y);
    ctx.lineTo(g1.x, g1.y);
    ctx.stroke();

    if (it.type === 'heavy_domino') {
      // Large cerclage laiton doré massif au centre avec 2 rivets !
      const b0 = bilerp(0.02, 0.39);
      const b1 = bilerp(0.98, 0.39);
      const b2 = bilerp(0.98, 0.61);
      const b3 = bilerp(0.02, 0.61);
      ctx.fillStyle = '#d9a43b';
      ctx.strokeStyle = '#6e490d';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.lineTo(b3.x, b3.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const s of [0.22, 0.78]) {
        const rv = bilerp(s, 0.5);
        ctx.fillStyle = '#fff0b3';
        ctx.beginPath();
        ctx.arc(rv.x, rv.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      // 2 gros points noir-or haut et bas
      this._drawPipDot(ctx, bilerp(0.5, 0.78), col, 2.5);
      this._drawPipDot(ctx, bilerp(0.5, 0.22), col, 2.5);
      return;
    }

    if (it.type === 'split_domino') {
      // Double flèche Y dorée gravée sur la face ivoire
      const stemB = bilerp(0.5, 0.18);
      const mid = bilerp(0.5, 0.50);
      const armL = bilerp(0.24, 0.80);
      const armR = bilerp(0.76, 0.80);
      ctx.strokeStyle = '#c98f1e';
      ctx.lineWidth = 3.0;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(stemB.x, stemB.y);
      ctx.lineTo(mid.x, mid.y);
      ctx.lineTo(armL.x, armL.y);
      ctx.moveTo(mid.x, mid.y);
      ctx.lineTo(armR.x, armR.y);
      ctx.stroke();
      return;
    }

    if (isStart) {
      // Bandeau doré haut sur le domino DÉPART
      const r0 = bilerp(0.04, 0.78);
      const r1 = bilerp(0.96, 0.78);
      const r2 = bilerp(0.96, 0.94);
      const r3 = bilerp(0.04, 0.94);
      ctx.fillStyle = '#e5b34f';
      ctx.beginPath();
      ctx.moveTo(r0.x, r0.y); ctx.lineTo(r1.x, r1.y); ctx.lineTo(r2.x, r2.y); ctx.lineTo(r3.x, r3.y);
      ctx.closePath();
      ctx.fill();
    }

    // Trait séparateur central gravé (comme un vrai domino !)
    const d0 = bilerp(0.14, 0.50);
    const d1 = bilerp(0.86, 0.50);
    ctx.strokeStyle = col.divider || '#3a342c';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(d0.x, d0.y);
    ctx.lineTo(d1.x, d1.y);
    ctx.stroke();

    // Motifs authentiques de points de domino (haut / bas) selon l'index de la pièce
    const PIP_PATTERNS = [
      [[[0.5, 0.74]], [[0.32, 0.22], [0.68, 0.34]]],
      [[[0.32, 0.66], [0.68, 0.80]], [[0.32, 0.20], [0.5, 0.29], [0.68, 0.38]]],
      [[[0.32, 0.65], [0.68, 0.65], [0.32, 0.81], [0.68, 0.81]], [[0.5, 0.28]]],
      [[[0.32, 0.66], [0.5, 0.74], [0.68, 0.82]], [[0.32, 0.20], [0.68, 0.20], [0.32, 0.36], [0.68, 0.36]]]
    ];
    const hash = Math.abs((it.colorIndex || 0) + Math.round((it.x || 0) * 0.1 + (it.y || 0) * 0.1)) % PIP_PATTERNS.length;
    const [topPips, botPips] = PIP_PATTERNS[hash];
    const pipR = Math.max(1.5, Math.min(2.35, wSpan * 0.09));

    for (const [s, t] of topPips) {
      if (isStart && t > 0.76) continue;
      this._drawPipDot(ctx, bilerp(s, t), col, pipR);
    }
    for (const [s, t] of botPips) {
      this._drawPipDot(ctx, bilerp(s, t), col, pipR);
    }
  }

  _drawPipDot(ctx, pos, col, r) {
    // Micro-reflet blanc en bas du creux (donne l'effet gravé en 3D !)
    ctx.fillStyle = col.pipHighlight || '#ffffff';
    ctx.beginPath();
    ctx.arc(pos.x + 0.5, pos.y + 0.65, r, 0, Math.PI * 2);
    ctx.fill();
    // Point noir creusé 100 % opaque
    ctx.fillStyle = col.pip || '#18181b';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawRampShape(ctx, x, y, length, width, angleDeg, isSelected = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angleDeg * DEG);
    const hl = length / 2;
    const hw = width / 2;

    // Ombre sous la rampe
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath();
    ctx.roundRect(-hl + 3, -hw + 7, length, width, 7);
    ctx.fill();

    // Base bois massif
    const wg = ctx.createLinearGradient(-hl, 0, hl, 0);
    wg.addColorStop(0, '#c4864b');
    wg.addColorStop(1, '#8c5326');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.roundRect(-hl, -hw, length, width, 6);
    ctx.fill();

    // Deux rails en laiton doré
    ctx.fillStyle = '#e5b34f';
    ctx.fillRect(-hl + 2, -hw, length - 4, 5);
    ctx.fillRect(-hl + 2, hw - 5, length - 4, 5);

    // Chevrons directionnels gravés
    ctx.strokeStyle = 'rgba(255, 236, 175, 0.85)';
    ctx.lineWidth = 2.4;
    for (let cx = -hl + 24; cx <= hl - 22; cx += 26) {
      ctx.beginPath();
      ctx.moveTo(cx - 5, -6);
      ctx.lineTo(cx + 4, 0);
      ctx.lineTo(cx - 5, 6);
      ctx.stroke();
    }

    if (isSelected) {
      ctx.strokeStyle = '#ffe480';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-hl - 3, -hw - 3, length + 6, width + 6, 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSteelBall(ctx, x, y, radius, z = 0, heavy = false) {
    ctx.save();
    // Ombre portée qui s'écarte et s'adoucit en l'air (saut ressort)
    const shScale = Math.max(0.45, 1 - z / 160);
    ctx.fillStyle = `rgba(0,0,0,${0.42 * shScale})`;
    ctx.beginPath();
    ctx.ellipse(x + 4 + z * 0.25, y + 7 + z * 0.12, radius * 1.05 * shScale, radius * 0.65 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();

    const drawY = y - z * 0.72;
    const drawR = radius * (1 + z / 280);
    // Sphère acier chromé ultra-brillant
    const grad = ctx.createRadialGradient(
      x - drawR * 0.35, drawY - drawR * 0.38, drawR * 0.1,
      x, drawY, drawR
    );
    if (heavy) {
      grad.addColorStop(0, '#fff2c4');
      grad.addColorStop(0.4, '#c79742');
      grad.addColorStop(0.85, '#593b10');
      grad.addColorStop(1, '#291a06');
    } else {
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.28, '#dce5eb');
      grad.addColorStop(0.68, '#6a7c87');
      grad.addColorStop(1, '#232e36');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, drawY, drawR, 0, Math.PI * 2);
    ctx.fill();

    // Reflet chaud de l'établi en bas
    ctx.strokeStyle = 'rgba(255, 224, 155, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, drawY, drawR - 1.2, 0.2, Math.PI * 0.9);
    ctx.stroke();
    ctx.restore();
  }

  _drawLever(ctx, it) {
    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate((it.angle || 0) * DEG);

    // Socle pétrole & laiton (fidèle ref2)
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.roundRect(-18, -12, 40, 30, 6);
    ctx.fill();

    ctx.fillStyle = '#124e5e';
    ctx.strokeStyle = '#e5b34f';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-20, -14, 40, 28, 6);
    ctx.fill();
    ctx.stroke();

    // Pivot laiton central
    ctx.fillStyle = '#e5b34f';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();

    // Manche rouge corail qui bascule
    const swing = -0.7 + (it.fallProgress || 0) * 1.45;
    ctx.save();
    ctx.rotate(swing);
    ctx.strokeStyle = '#f2c85b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(26, -12);
    ctx.stroke();
    ctx.fillStyle = it.heavy ? '#a85a1c' : '#d63b2f';
    ctx.strokeStyle = '#ffe188';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(28, -13, it.heavy ? 9.5 : 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (it.heavy) {
      // Petit emblème poids laiton
      ctx.fillStyle = '#ffe078';
      ctx.font = '800 10px sans-serif';
      ctx.textAlign = 'center';
      // Mot traduit dans les 31 langues (avant : « LOURD » en français pour tout le monde)
      ctx.fillText(this._i18n ? this._i18n.t('heavy_tag') : 'LOURD', 0, 24);
    }
    ctx.restore();
  }

  _drawSpring(ctx, it, isSelected) {
    ctx.save();
    ctx.translate(it.x, it.y);
    const comp = (it.springCompress || 0) * 8;

    // Socle rond en laiton
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(2, 6, 22, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#a37524';
    ctx.strokeStyle = '#f5d273';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 2, 21, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spires métalliques du ressort
    ctx.strokeStyle = '#dce5ec';
    ctx.lineWidth = 3.2;
    for (let i = 0; i < 4; i++) {
      const yy = -3 - i * (4.5 - comp * 0.35);
      ctx.beginPath();
      ctx.ellipse(0, yy, 13, 6.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Plateau supérieur corail + flèche direction
    const topY = -20 + comp;
    ctx.fillStyle = '#cf3b2e';
    ctx.strokeStyle = '#f5d273';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, topY, 17, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(0, topY);
    ctx.rotate((it.angle || 0) * DEG);
    ctx.fillStyle = '#fff0bc';
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(-4, -5);
    ctx.lineTo(-4, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if (isSelected) {
      ctx.strokeStyle = '#ffe582';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, -4, 28, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSeesaw(ctx, it) {
    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate((it.angle || 0) * DEG);
    const hl = (it.length || 132) / 2;
    const tiltShift = (it.tilt ?? -1) * 7;

    // Ombre
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath();
    ctx.roundRect(-hl + 4, -10, hl * 2, 26, 6);
    ctx.fill();

    // Pivot laiton central
    ctx.fillStyle = '#b5842b';
    ctx.strokeStyle = '#f5d273';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-14, -16, 28, 32, 6);
    ctx.fill();
    ctx.stroke();

    // Planche bois basculante avec >>> dorés (fidèle ref4)
    ctx.save();
    ctx.rotate(tiltShift * 0.012);
    const pg = ctx.createLinearGradient(-hl, -12, hl, 12);
    pg.addColorStop(0, '#9c5a2c');
    pg.addColorStop(0.5, '#bd7640');
    pg.addColorStop(1, '#753f1b');
    ctx.fillStyle = pg;
    ctx.strokeStyle = '#e5b34f';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-hl, -13, hl * 2, 26, 7);
    ctx.fill();
    ctx.stroke();

    // Chevrons >>> dorés
    ctx.strokeStyle = '#ffe7a0';
    ctx.lineWidth = 2.5;
    for (const cx of [-18, 0, 18]) {
      ctx.beginPath();
      ctx.moveTo(cx - 5, -6);
      ctx.lineTo(cx + 4, 0);
      ctx.lineTo(cx - 5, 6);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  _drawMagnet(ctx, it, isSelected) {
    ctx.save();
    ctx.translate(it.x, it.y);

    // Aura magnétique discrète
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
    ctx.strokeStyle = `rgba(92, 214, 255, ${0.22 + pulse * 0.18})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const img = this.sprites.get('magnet');
    if (img) {
      const mw = 46;
      const mh = mw * (img.height / img.width);
      ctx.drawImage(img, -mw / 2, -mh * 0.68, mw, mh);
    } else {
      ctx.strokeStyle = '#d93d2e';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(0, -8, 16, Math.PI, 0);
      ctx.stroke();
    }

    // Petite flèche de déviation en laiton/bleu
    ctx.save();
    ctx.rotate((it.steerAngle ?? it.angle ?? 0) * DEG);
    ctx.fillStyle = '#74e3ff';
    ctx.beginPath();
    ctx.moveTo(34, 0);
    ctx.lineTo(22, -6);
    ctx.lineTo(22, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if (isSelected) {
      ctx.strokeStyle = '#ffe582';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawElectricArc(ctx, x1, y1, x2, y2, strength) {
    ctx.save();
    ctx.strokeStyle = `rgba(110, 232, 255, ${0.55 + strength * 0.45})`;
    ctx.lineWidth = 3.2;
    ctx.shadowColor = '#3fd3ff';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const steps = 6;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const mx = x1 + (x2 - x1) * t + Math.sin(this.time * 45 + i * 2.3) * 7;
      const my = y1 + (y2 - y1) * t + Math.cos(this.time * 41 + i * 1.9) * 7;
      ctx.lineTo(mx, my);
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  _drawSwitch(ctx, it, i18n) {
    ctx.save();
    ctx.translate(it.x, it.y);
    const isLeft = it.side === 'left';
    const baseCol = isLeft ? '#9e2820' : '#125061';

    // Socle sculpté bois/laiton (fidèle ref4)
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.roundRect(-24, -14, 52, 42, 8);
    ctx.fill();

    ctx.fillStyle = baseCol;
    ctx.strokeStyle = '#e5b34f';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(-24, -18, 48, 38, 8);
    ctx.fill();
    ctx.stroke();

    // Dôme lumineux au-dessus
    if (it.triggered) {
      const gg = ctx.createRadialGradient(0, -10, 2, 0, -10, 38);
      gg.addColorStop(0, 'rgba(255, 244, 175, 0.95)');
      gg.addColorStop(1, 'rgba(255, 200, 80, 0)');
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.arc(0, -10, 38, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = it.triggered ? '#fff2a8' : '#d6b685';
    ctx.strokeStyle = '#f2c85b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -8, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (i18n && (it.side === 'left' || it.side === 'right')) {
      ctx.fillStyle = '#ffe9b2';
      ctx.font = '800 9px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(i18n.t(isLeft ? 'left_switch' : 'right_switch'), 0, 14);
    }
    ctx.restore();
  }

  _drawGearShape(ctx, x, y, r, rot, subtle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const teeth = 12;
    ctx.fillStyle = subtle ? 'rgba(218, 165, 62, 0.85)' : '#d9a43b';
    ctx.strokeStyle = '#7d5414';
    ctx.lineWidth = 2.2;

    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (Math.PI * i) / teeth;
      const rad = i % 2 === 0 ? r : r * 0.78;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Moyeu central
    ctx.fillStyle = '#4a2e10';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f5d273';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#f5d273';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawGoal(ctx, goal) {
    if (goal.type === 'switches') return; // La porte cadenassée est déjà dessinée par _drawGate
    ctx.save();
    ctx.translate(goal.x, goal.y);

    // Aura dorée vivante autour de l'objectif
    const act = goal.activated;
    const pulse = 0.5 + 0.5 * Math.sin(this.time * (act ? 8 : 3));
    const haloR = act ? 76 + pulse * 14 : 50 + pulse * 6;
    const hg = ctx.createRadialGradient(0, -6, 6, 0, -6, haloR);
    hg.addColorStop(0, act ? 'rgba(255, 232, 128, 0.78)' : 'rgba(255, 224, 140, 0.28)');
    hg.addColorStop(1, 'rgba(255, 210, 90, 0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(0, -6, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Ombre de contact douce
    ctx.fillStyle = 'rgba(0,0,0,0.38)';
    ctx.beginPath();
    ctx.ellipse(3, 18, 34, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    if (goal.type === 'chest') {
      const img = this.sprites.get(act ? 'chest_open' : 'chest_closed');
      if (img) {
        const w = 88;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, -w / 2, -h * 0.64, w, h);
      }
    } else if (goal.type === 'bell') {
      const img = this.sprites.get('bell_arch');
      const sway = act ? Math.sin(this.time * 18) * 0.12 * (1 - Math.min(0.6, goal.animProgress * 0.4)) : 0;
      ctx.rotate(sway);
      if (img) {
        const w = 82;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, -w / 2, -h * 0.72, w, h);
      }
      if (act) {
        ctx.strokeStyle = 'rgba(255, 235, 140, 0.85)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, -18, 34 + pulse * 14, -0.8, 0.8);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -18, 34 + pulse * 14, Math.PI - 0.8, Math.PI + 0.8);
        ctx.stroke();
      }
    } else if (goal.type === 'lantern') {
      const img = this.sprites.get('lantern');
      if (img) {
        const h = 92;
        const w = h * (img.width / img.height);
        ctx.drawImage(img, -w / 2, -h * 0.74, w, h);
      }
    } else if (goal.type === 'songbird') {
      const img = this.sprites.get('songbird');
      const bob = act ? Math.sin(this.time * 12) * 5 - 8 : 0;
      if (img) {
        const h = 96;
        const w = h * (img.width / img.height);
        ctx.drawImage(img, -w / 2, -h * 0.74 + bob, w, h);
      }
    } else if (goal.type === 'key_lock') {
      // Serrure sculptée + grande clé dorée
      ctx.fillStyle = '#154e5e';
      ctx.strokeStyle = '#f2c85b';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.roundRect(-28, -28, 56, 56, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = act ? '#fff2a6' : '#d4a348';
      ctx.beginPath();
      ctx.arc(0, -6, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-5, 2, 10, 16);
    } else {
      // Grande Machine d'Atelier (engrenages dorés + cadran lumineux)
      this._drawGearShape(ctx, -18, -8, 26, act ? this.time * 5.2 : this.time * 0.4, false);
      this._drawGearShape(ctx, 18, 4, 20, act ? -this.time * 6.8 : -this.time * 0.5, false);
      ctx.fillStyle = act ? '#fff0a0' : '#c8372d';
      ctx.strokeStyle = '#f5d273';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -18, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }
}
