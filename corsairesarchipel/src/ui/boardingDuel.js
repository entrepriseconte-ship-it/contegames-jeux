// Les Corsaires de l'Archipel — Duel d'Abordage Épée & Pistolet à Silex à l'Ancienne (60 FPS Canvas HD Pixar)
// Bonus Équipage recruté (+15 PV/niv, +12 % dégâts/niv, recharge pistolet plus rapide) + Animations spectaculaires :
// bonds d'escrime, grands arcs de lame dorés/argentés, chocs d'épées & parade héroïque, tir pistolet à silex avec gros recul & fumée !

export class BoardingDuelController {
  constructor({ overlayEl, canvas, soundEngine, i18n, onComplete }) {
    this.overlay = overlayEl;
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.sound = soundEngine;
    this.i18n = i18n;
    this.onComplete = onComplete;

    this.active = false;
    this.rafId = null;
    this.lastTs = 0;
    this.state = null;

    // Préchargement des 3 visuels Pixar HD du duel (pont de galion + Capitaine Corsaire + Capitaine Anglais Royal Navy)
    const loadImg = (src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      return img;
    };
    this.art = {
      bg: loadImg('assets/ui/duel/duel_deck_bg.webp'),
      corsair: loadImg('assets/ui/duel/duel_corsair.webp'),
      english: loadImg('assets/ui/duel/duel_english.webp'),
    };

    this._onKey = (e) => {
      if (!this.active) return;
      const k = e.key.toLowerCase();
      if (k === 'j' || k === ' ' || k === 'a') {
        e.preventDefault();
        this.doSword();
      } else if (k === 'k' || k === 'e' || k === 'f') {
        e.preventDefault();
        this.doPistol();
      }
    };
  }

  start({ enemyName = 'Capitaine Anglais', isEnglish = true, enemyMaxHp = 115, crewLevel = 0 } = {}) {
    if (!this.overlay || !this.canvas || !this.ctx) return;
    this.active = true;
    const lvl = Math.max(0, Math.min(5, Math.round(crewLevel || 0)));
    const pMaxHp = 100 + lvl * 15;
    const dmgMult = 1 + lvl * 0.12;
    const pistolMaxCd = Math.max(1.45, Number((2.35 - lvl * 0.16).toFixed(2)));

    this.state = {
      enemyName,
      isEnglish,
      crewLevel: lvl,
      dmgMult,
      time: 0,
      pHp: pMaxHp,
      pMaxHp,
      eHp: enemyMaxHp,
      eMaxHp: enemyMaxHp,
      swordCd: 0,
      pistolCd: 0,
      pistolMaxCd,
      // Animations dynamiques amplifiées ("un peu plus de folie"!)
      pLunge: 0,       // 0..1 bond + fente épée joueur
      pPistolAnim: 0,  // 0..1 fort recul + éclair pistolet joueur
      pParryAnim: 0,   // 0..1 parade héroïque + contre-attaque
      pHitFlash: 0,
      pRecoil: 0,
      eHitFlash: 0,
      eRecoil: 0,
      eStunTimer: 0,   // > 0 : capitaine anglais sonné avec étoiles tournantes après une parade !
      eWindup: 0,      // > 0 : le capitaine anglais arme son sabre -> PARER !
      eWindupMax: 0.96,
      eAttackAnim: 0,
      eNextAttackIn: 1.45,
      shake: 0,
      hitStop: 0,      // micro-gel d'impact (35 ms) pour des coups ultra-percutants !
      bannerText: '',
      bannerTimer: 0,
      bannerColor: '#ffe47a',
      finished: false,
      finishTimer: 0,
      won: false,
      sparks: [],
      smokes: [],
      tracers: [],
      rings: [],       // ondes de choc lumineuses aux chocs d'épées & tirs !
      slashes: [],     // arcs de lame dorés/argentés persistants !
    };

    const nameEl = document.getElementById('duel-enemy-name');
    if (nameEl) nameEl.textContent = enemyName.toUpperCase();
    const pNameEl = document.getElementById('duel-player-name');
    if (pNameEl) pNameEl.textContent = this.i18n.t('duel_our_captain');
    const titleEl = document.getElementById('duel-title');
    if (titleEl) titleEl.textContent = this.i18n.t('duel_title');
    const subEl = document.getElementById('duel-sub');
    // Les touches du clavier [J] / [K] ne s'affichent que sur PC (inutiles sur téléphone)
    const fine = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (subEl) subEl.textContent = fine ? this.i18n.t('duel_hint') : this.i18n.t('duel_hint').replace(/\s*\[[A-Z]\]/g, '');
    const swLbl = document.getElementById('txt-duel-sword');
    if (swLbl) swLbl.textContent = this.i18n.t('duel_btn_sword');
    const piLbl = document.getElementById('txt-duel-pistol');
    if (piLbl) piLbl.textContent = this.i18n.t('duel_btn_pistol');

    // Badge clair du Bonus Équipage recruté (traduit 31 langues)
    const crewEl = document.getElementById('duel-crew-badge');
    if (crewEl) {
      if (lvl > 0) {
        const bonusPct = lvl * 12;
        const hpBonus = lvl * 15;
        crewEl.textContent = this.i18n
          .t('duel_crew_bonus')
          .replace('{lvl}', String(lvl))
          .replace('{pct}', String(bonusPct))
          .replace('{hp}', String(hpBonus));
      } else {
        crewEl.textContent = this.i18n.t('duel_crew_hint');
      }
    }

    this.overlay.classList.remove('hidden');
    // Libellés des deux boutons : la police rétrécit jusqu'à tenir dans le bouton (mots longs en finnois, néerlandais…)
    for (const lbl of [swLbl, piLbl]) {
      if (!lbl) continue;
      lbl.style.fontSize = '';
      const box = lbl.closest('.b3-m') || lbl.parentElement;
      let size = parseFloat(getComputedStyle(lbl).fontSize) || 14;
      let guard = 0;
      while (guard++ < 30 && size > 9 && (lbl.scrollWidth > box.clientWidth + 0.5 || box.scrollHeight > box.clientHeight + 0.5)) {
        size -= 0.5;
        lbl.style.fontSize = `${size}px`;
      }
    }
    window.addEventListener('keydown', this._onKey);
    this._syncBars();

    this.lastTs = performance.now();
    const tick = (ts) => {
      if (!this.active) return;
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
      this.lastTs = ts;
      this._step(dt);
      this._draw();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    window.removeEventListener('keydown', this._onKey);
    if (this.overlay) this.overlay.classList.add('hidden');
  }

  _spawnSparks(x, y, count = 18, gold = true) {
    const s = this.state;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 115 + Math.random() * 310;
      s.sparks.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 65,
        life: 0.30 + Math.random() * 0.28,
        maxLife: 0.58,
        color: gold ? (i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#fff2a6' : '#ffba38') : (i % 2 === 0 ? '#ffe16e' : '#ff6b38'),
        size: 2.4 + Math.random() * 3.0,
      });
    }
  }

  _spawnRing(x, y, maxR = 78, color = '#fff2a8', lineWidth = 6) {
    this.state.rings.push({ x, y, r: 8, maxR, life: 0.26, maxLife: 0.26, color, lineWidth });
  }

  _spawnSlash(x, y, dir = 1, color = '#ffe88a', radius = 92) {
    this.state.slashes.push({ x, y, dir, color, radius, life: 0.28, maxLife: 0.28 });
  }

  _spawnPistolSmoke(x, y, dir = 1) {
    const s = this.state;
    for (let i = 0; i < 16; i++) {
      s.smokes.push({
        x: x + dir * (6 + Math.random() * 24),
        y: y + (Math.random() - 0.5) * 24,
        vx: dir * (48 + Math.random() * 120),
        vy: -28 - Math.random() * 58,
        r: 12 + Math.random() * 20,
        life: 0.55 + Math.random() * 0.55,
        maxLife: 1.10,
      });
    }
  }

  _showBanner(text, color = '#ffe47a', duration = 0.85) {
    this.state.bannerText = text;
    this.state.bannerColor = color;
    this.state.bannerTimer = duration;
  }

  doSword() {
    const s = this.state;
    if (!this.active || !s || s.finished) return;
    if (s.swordCd > 0 && s.eWindup <= 0) return;

    // Si le capitaine anglais arme son coup -> PARADE HÉROÏQUE + CONTRE-ATTAQUE FULGURANTE !
    if (s.eWindup > 0) {
      s.eWindup = 0;
      s.eNextAttackIn = 1.75 + Math.random() * 0.6;
      s.pParryAnim = 1.0;
      s.pLunge = 1.0;
      s.swordCd = 0.26;
      const dmg = Math.round(34 * s.dmgMult);
      s.eHp = Math.max(0, s.eHp - dmg);
      s.eHitFlash = 1.0;
      s.eRecoil = 1.25;
      s.eStunTimer = 0.72;
      s.shake = 1.15;
      s.hitStop = 0.04;
      this._spawnSparks(368, 138, 36, true);
      this._spawnRing(368, 138, 98, '#7effbe', 7);
      this._spawnSlash(355, 136, 1, '#7effbe', 105);
      this._showBanner(`${this.i18n.t('duel_parry_ok')} -${dmg}`, '#72ffb5', 0.98);
      this.sound.playSfx('bell');
      this.sound.playSfx('hit_wood', 0.2);
      this._checkEnd();
      this._syncBars();
      return;
    }

    // Fente bondissante & grand coup de sabre courbe !
    s.swordCd = 0.34;
    s.pLunge = 1.0;
    const dmg = Math.round(18 * s.dmgMult);
    s.eHp = Math.max(0, s.eHp - dmg);
    s.eHitFlash = 0.85;
    s.eRecoil = 0.78;
    s.shake = 0.48;
    this._spawnSparks(412, 144, 18, true);
    this._spawnRing(412, 144, 58, '#fff0a4', 4.5);
    this._spawnSlash(382, 142, 1, '#ffe688', 94);
    this._showBanner(`⚔️ -${dmg}`, '#ffe68a', 0.62);
    this.sound.playSfx('hit_wood', 0.15);
    this._checkEnd();
    this._syncBars();
  }

  doPistol() {
    const s = this.state;
    if (!this.active || !s || s.finished || s.pistolCd > 0) return;

    s.pistolCd = s.pistolMaxCd;
    s.pPistolAnim = 1.0;
    s.pRecoil = 0.85;
    // Le tir au pistolet à silex interrompt & sonne même un coup ennemi !
    if (s.eWindup > 0) {
      s.eWindup = 0;
      s.eNextAttackIn = 1.9;
      s.eStunTimer = 0.55;
    }
    const dmg = Math.round(38 * s.dmgMult);
    s.eHp = Math.max(0, s.eHp - dmg);
    s.eHitFlash = 1.0;
    s.eRecoil = 1.38;
    s.shake = 1.25;
    s.hitStop = 0.045;
    s.tracers.push({ x1: 274, y1: 148, x2: 502, y2: 140, life: 0.18, maxLife: 0.18 });
    this._spawnPistolSmoke(278, 146, 1);
    this._spawnRing(276, 148, 62, '#ffe066', 5.5);
    this._spawnRing(502, 140, 84, '#ff9838', 6.0);
    this._spawnSparks(502, 140, 28, false);
    this._showBanner(`💥 ${this.i18n.t('duel_flintlock_hit')} -${dmg}!`, '#ffd24c', 0.95);
    this.sound.playSfx('cannon', 0.1);
    this._checkEnd();
    this._syncBars();
  }

  _checkEnd() {
    const s = this.state;
    if (s.finished) return;
    if (s.eHp <= 0) {
      s.finished = true;
      s.won = true;
      s.finishTimer = 1.05;
      this._spawnSparks(488, 142, 42, true);
      this._spawnRing(488, 142, 118, '#7dffae', 7);
      this._showBanner(this.i18n.t('duel_victory'), '#7dffae', 1.25);
      this.sound.playSfx('win');
    } else if (s.pHp <= 0) {
      s.finished = true;
      s.won = false;
      s.finishTimer = 0.95;
      this._showBanner(this.i18n.t('duel_defeat'), '#ff7b64', 1.1);
    }
  }

  _step(dt) {
    const s = this.state;
    if (!s) return;
    if (s.hitStop > 0) {
      s.hitStop = Math.max(0, s.hitStop - dt);
      s.shake = Math.max(0, s.shake - dt * 1.2);
      return;
    }

    s.time += dt;
    s.swordCd = Math.max(0, s.swordCd - dt);
    s.pistolCd = Math.max(0, s.pistolCd - dt);
    s.pLunge = Math.max(0, s.pLunge - dt * 3.1);
    s.pPistolAnim = Math.max(0, s.pPistolAnim - dt * 2.5);
    s.pParryAnim = Math.max(0, s.pParryAnim - dt * 2.8);
    s.pHitFlash = Math.max(0, s.pHitFlash - dt * 3.5);
    s.pRecoil = Math.max(0, s.pRecoil - dt * 3.2);
    s.eHitFlash = Math.max(0, s.eHitFlash - dt * 3.2);
    s.eRecoil = Math.max(0, s.eRecoil - dt * 2.6);
    s.eStunTimer = Math.max(0, s.eStunTimer - dt);
    s.eAttackAnim = Math.max(0, s.eAttackAnim - dt * 2.9);
    s.shake = Math.max(0, s.shake - dt * 3.2);
    s.bannerTimer = Math.max(0, s.bannerTimer - dt);

    // Particules : étincelles, fumée poudre noire, traînées, ondes de choc & arcs de lame
    for (let i = s.sparks.length - 1; i >= 0; i--) {
      const p = s.sparks[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 440 * dt;
      p.life -= dt;
      if (p.life <= 0) s.sparks.splice(i, 1);
    }
    for (let i = s.smokes.length - 1; i >= 0; i--) {
      const m = s.smokes[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.vx *= 0.94;
      m.r += 28 * dt;
      m.life -= dt;
      if (m.life <= 0) s.smokes.splice(i, 1);
    }
    for (let i = s.tracers.length - 1; i >= 0; i--) {
      s.tracers[i].life -= dt;
      if (s.tracers[i].life <= 0) s.tracers.splice(i, 1);
    }
    for (let i = s.rings.length - 1; i >= 0; i--) {
      const rg = s.rings[i];
      rg.life -= dt;
      const frac = 1 - Math.max(0, rg.life / rg.maxLife);
      rg.r = 8 + (rg.maxR - 8) * (1 - (1 - frac) * (1 - frac));
      if (rg.life <= 0) s.rings.splice(i, 1);
    }
    for (let i = s.slashes.length - 1; i >= 0; i--) {
      s.slashes[i].life -= dt;
      if (s.slashes[i].life <= 0) s.slashes.splice(i, 1);
    }

    if (s.finished) {
      s.finishTimer -= dt;
      if (s.finishTimer <= 0) {
        const won = s.won;
        this.stop();
        if (typeof this.onComplete === 'function') this.onComplete(won);
      }
      return;
    }

    // logique dynamique du Capitaine Anglais (armement lisible PARER ! puis fente bondissante)
    if (s.eWindup > 0) {
      s.eWindup -= dt;
      if (s.eWindup <= 0) {
        s.eAttackAnim = 1.0;
        s.eNextAttackIn = 1.55 + Math.random() * 0.7;
        const eDmg = 18;
        s.pHp = Math.max(0, s.pHp - eDmg);
        s.pHitFlash = 1.0;
        s.pRecoil = 1.05;
        s.shake = 0.85;
        this._spawnSparks(250, 148, 20, false);
        this._spawnRing(250, 148, 66, '#ff6d4a', 5);
        this._spawnSlash(278, 144, -1, '#ff8e5c', 96);
        this._showBanner(`-${eDmg}`, '#ff785c', 0.65);
        this.sound.playSfx('hit_wood', 0.12);
        this._checkEnd();
      }
    } else if (s.eStunTimer <= 0) {
      s.eNextAttackIn -= dt;
      if (s.eNextAttackIn <= 0) {
        s.eWindup = s.eWindupMax;
        this.sound.playSfx('click');
      }
    }

    this._syncBars();
  }

  _syncBars() {
    const s = this.state;
    if (!s) return;
    const pf = document.getElementById('duel-player-hp');
    const ef = document.getElementById('duel-enemy-hp');
    if (pf) pf.style.width = `${Math.max(0, (s.pHp / s.pMaxHp) * 100)}%`;
    if (ef) ef.style.width = `${Math.max(0, (s.eHp / s.eMaxHp) * 100)}%`;

    const pBtn = document.getElementById('btn-duel-pistol');
    const pBar = document.getElementById('duel-pistol-bar');
    if (pBar) pBar.style.width = `${Math.round((1 - s.pistolCd / s.pistolMaxCd) * 100)}%`;
    if (pBtn) pBtn.classList.toggle('reloading', s.pistolCd > 0.02);

    const sBtn = document.getElementById('btn-duel-sword');
    if (sBtn) sBtn.classList.toggle('parry-glow', s.eWindup > 0);
  }

  _drawDuelist(ctx, x, y, dir, { isEnglish, lunge, pistolAnim, parryAnim, windup, hitFlash, recoil, stunTimer, t }) {
    ctx.save();
    // Jeu de jambes d'escrime très vivant même en garde + bonds amples à l'attaque !
    const phase = t * 5.2 + (dir > 0 ? 0 : 1.9);
    const footworkX = Math.sin(phase * 0.72) * 11.0;
    const footworkHop = Math.abs(Math.sin(phase)) * -5.5;
    const lungeArcY = -Math.sin(Math.min(1, lunge) * Math.PI) * 26;
    const windupBack = windup > 0 ? -24 : 0;
    const shiftX = dir * (lunge * 96 - recoil * 48 - pistolAnim * 24 + windupBack) + footworkX;
    const shiftY = footworkHop + lungeArcY;
    const tilt = dir * (lunge * 0.25 - recoil * 0.24 - pistolAnim * 0.16 - (windup > 0 ? 0.18 : 0) + Math.sin(phase * 0.72) * 0.035);
    const squashX = 1 + lunge * 0.07 - recoil * 0.04;
    const squashY = 1 + Math.sin(phase) * 0.022 - lunge * 0.04;

    ctx.translate(x + shiftX, y + shiftY);

    // Ombre ancrée sur les planches du pont (suit le bond en hauteur !)
    const shadowScale = Math.max(0.72, 1 + shiftY * 0.008);
    ctx.fillStyle = 'rgba(18, 8, 2, 0.48)';
    ctx.beginPath();
    ctx.ellipse(0, 108 - shiftY * 0.85, 68 * shadowScale, 15 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lignes de vitesse derrière le duelliste lors d'un bond à l'épée !
    if (lunge > 0.30) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 245, 200, ${lunge * 0.62})`;
      ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        const ly = -55 + i * 38;
        ctx.beginPath();
        ctx.moveTo(-dir * 52, ly);
        ctx.lineTo(-dir * (105 + i * 14), ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Halo d'alerte doré/écarlate pulsant quand le Capitaine Anglais arme son sabre !
    if (windup > 0) {
      const pulse = 0.72 + 0.28 * Math.sin(t * 26);
      const wg = ctx.createRadialGradient(0, -10, 14, 0, -10, 138);
      wg.addColorStop(0, `rgba(255, 224, 92, ${0.65 * pulse})`);
      wg.addColorStop(0.55, `rgba(255, 64, 28, ${0.38 * pulse})`);
      wg.addColorStop(1, 'rgba(255, 40, 16, 0)');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.arc(0, -10, 138, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sprite Pixar HD du capitaine (pivot aux bottes + élan/squash-and-stretch dynamique)
    const img = isEnglish ? this.art?.english : this.art?.corsair;
    ctx.save();
    ctx.translate(0, 104);
    ctx.rotate(tilt);
    ctx.scale(squashX, squashY);
    if (img && img.complete && img.naturalWidth > 0) {
      if (hitFlash > 0.18) {
        ctx.filter = `brightness(${(1 + hitFlash * 0.95).toFixed(2)}) saturate(1.35)`;
      } else if (windup > 0) {
        ctx.filter = 'brightness(1.16) contrast(1.08)';
      }
      const size = 250;
      ctx.drawImage(img, -size * 0.5, -size + 14, size, size);
      ctx.filter = 'none';
    }
    ctx.restore();

    // Étoiles dorées tournantes au-dessus du Capitaine Anglais quand il est sonné par une parade !
    if (stunTimer > 0) {
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const ang = t * 9 + (i * Math.PI * 2) / 3;
        const sx = Math.cos(ang) * 32;
        const sy = -104 + Math.sin(ang) * 9;
        ctx.fillStyle = '#ffe966';
        ctx.font = '900 18px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('★', sx, sy);
      }
      ctx.restore();
    }

    // Éclair incandescent massif du pistolet à silex au départ du coup !
    if (pistolAnim > 0.30) {
      const fl = (pistolAnim - 0.30) / 0.70;
      const fx = dir > 0 ? 64 : -64;
      const fy = -8;
      const g = ctx.createRadialGradient(fx, fy, 4, fx, fy, 74 * fl);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.28, '#fff078');
      g.addColorStop(0.62, 'rgba(255, 134, 24, 0.78)');
      g.addColorStop(1, 'rgba(255, 80, 8, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(fx, fy, 74 * fl, 0, Math.PI * 2);
      ctx.fill();
    }

    // Alerte lumineuse PARER ! au-dessus du Capitaine Anglais quand il lève son sabre
    if (windup > 0) {
      ctx.save();
      const pulse = 1 + 0.16 * Math.sin(t * 26);
      ctx.translate(0, -118);
      ctx.scale(pulse, pulse);
      ctx.font = '900 23px CinzelDecorative, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5.5;
      ctx.strokeStyle = '#3d0802';
      ctx.strokeText(`⚠ ${this.i18n.t('duel_parry_now')}`, 0, 0);
      ctx.fillStyle = '#ffea66';
      ctx.fillText(`⚠ ${this.i18n.t('duel_parry_now')}`, 0, 0);
      ctx.restore();
    }

    ctx.restore();
  }

  _draw() {
    const ctx = this.ctx;
    const s = this.state;
    if (!ctx || !s) return;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.save();
    if (s.shake > 0.01) {
      ctx.translate((Math.random() - 0.5) * 18 * s.shake, (Math.random() - 0.5) * 13 * s.shake);
    }

    // 1. Décor peint Pixar HD du pont de galion ensoleillé (léger roulis marin)
    const bg = this.art?.bg;
    if (bg && bg.complete && bg.naturalWidth > 0) {
      const swayX = Math.sin(s.time * 1.6) * 5;
      const swayY = Math.cos(s.time * 1.2) * 3;
      ctx.drawImage(bg, -10 + swayX, -8 + swayY, W + 20, H + 16);
    } else {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#195a8a');
      sky.addColorStop(0.55, '#68b4d8');
      sky.addColorStop(1, '#5e3416');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
    }

    // Vignette chaude cinéma + poussières dorées vivantes sur le pont
    const vig = ctx.createRadialGradient(W * 0.5, H * 0.52, W * 0.24, W * 0.5, H * 0.5, W * 0.62);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(10, 6, 2, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // 2. Les 2 Capitaines Pixar HD en duel ultra-dynamique sur le pont !
    this._drawDuelist(ctx, 212, 168, 1, {
      isEnglish: false,
      lunge: s.pLunge,
      pistolAnim: s.pPistolAnim,
      parryAnim: s.pParryAnim,
      windup: 0,
      hitFlash: s.pHitFlash,
      recoil: s.pRecoil,
      stunTimer: 0,
      t: s.time,
    });
    this._drawDuelist(ctx, 508, 168, -1, {
      isEnglish: true,
      lunge: s.eAttackAnim,
      pistolAnim: 0,
      parryAnim: 0,
      windup: s.eWindup,
      hitFlash: s.eHitFlash,
      recoil: s.eRecoil,
      stunTimer: s.eStunTimer,
      t: s.time,
    });

    // 3. Grands arcs de sabre lumineux dorés/argentés !
    for (const sl of s.slashes) {
      const a = Math.max(0, sl.life / sl.maxLife);
      ctx.save();
      ctx.translate(sl.x, sl.y);
      ctx.scale(sl.dir, 1);
      ctx.strokeStyle = sl.color;
      ctx.shadowColor = sl.color;
      ctx.shadowBlur = 18;
      ctx.globalAlpha = a * 0.95;
      ctx.lineWidth = 11 * a + 2;
      ctx.beginPath();
      ctx.arc(0, 0, sl.radius, -1.05, 0.98);
      ctx.stroke();
      // Cœur blanc incandescent de la lame
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4 * a;
      ctx.beginPath();
      ctx.arc(0, 0, sl.radius - 2, -0.92, 0.85);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Ondes de choc lumineuses aux parades & impacts de pistolet
    for (const rg of s.rings) {
      const a = Math.max(0, rg.life / rg.maxLife);
      ctx.save();
      ctx.strokeStyle = rg.color;
      ctx.shadowColor = rg.color;
      ctx.shadowBlur = 14;
      ctx.globalAlpha = a * 0.85;
      ctx.lineWidth = rg.lineWidth * a;
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Traînée incandescente de balle de pistolet à silex
    for (const tr of s.tracers) {
      const a = tr.life / tr.maxLife;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 248, 195, ${a})`;
      ctx.shadowColor = '#ffb938';
      ctx.shadowBlur = 16;
      ctx.lineWidth = 6 * a + 1.5;
      ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2); ctx.stroke();
      ctx.restore();
    }

    // 6. Gros panaches réalistes de fumée blanche de poudre noire
    for (const m of s.smokes) {
      const a = Math.max(0, (m.life / m.maxLife) * 0.82);
      const sg = ctx.createRadialGradient(m.x, m.y, m.r * 0.14, m.x, m.y, m.r);
      sg.addColorStop(0, `rgba(254, 250, 242, ${a})`);
      sg.addColorStop(0.55, `rgba(225, 220, 210, ${a * 0.68})`);
      sg.addColorStop(1, 'rgba(200, 195, 185, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    }

    // 7. Gerbes d'étincelles d'acier brillantes
    for (const p of s.sparks) {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // 8. Texte d'impact / Parade / Victoire sculpté en relief doré
    if (s.bannerTimer > 0 && s.bannerText) {
      ctx.save();
      ctx.font = '900 28px CinzelDecorative, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(24, 10, 2, 0.92)';
      ctx.strokeText(s.bannerText, W * 0.5, 48);
      ctx.fillStyle = s.bannerColor;
      ctx.fillText(s.bannerText, W * 0.5, 48);
      ctx.restore();
    }

    ctx.restore();
  }
}
