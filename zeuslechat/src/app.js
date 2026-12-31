// Zeus le Chat — Le Dragon des Royaumes : Contrôleur Principal 60 FPS (Accueil, 8 Mondes, Vol, 5 Vies, 31 Langues)
import { WORLDS, COLLECTION_CREATURES, COLLECTION_RELICS, getWorldById } from './data/worlds.js';
import { getLevelById, getLevelsForWorld } from './data/levels.js';
import { ASSET_MANIFEST } from './data/assetManifest.js';
import { SUPPORTED_LANGS, detectInitialLang, getLang, setLang, t, getMissionText } from './data/i18n.js';
import {
  saveManager,
  MAX_LIVES,
  LIFE_COST_ONE,
  LIFE_COST_PASS_2H,
} from './core/saveManager.js';
const adManager = { isGamePix: false, init() {}, canShowRewarded: () => false, updateLevel() {}, updateScore() {}, signalHappyMoment() {}, maybeShowInterstitialAfterLevel() {}, async showRewardedAd() { return false; } };
import { audioManager } from './core/audioManager.js';
import { FlightRenderer } from './engine/flightRenderer.js';
import { FlightEngine, DASH_COOLDOWN } from './engine/flightEngine.js';

const $ = (id) => document.getElementById(id);

function formatMmSs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

class ZeusGameApp {
  constructor() {
    this.activeScreen = 'home';
    this.selectedWorldId = 1;
    this.activeLevel = null;
    this.activeModal = null;
    this.returnToPauseAfterSettings = false;
    this.bannerTimer = null;

    this.homeCanvas = $('home-canvas');
    this.homeCtx = this.homeCanvas.getContext('2d', { alpha: false });
    this.homeImages = new Map();
    this.homePetals = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: -0.04 - Math.random() * 0.05,
      vy: 0.02 + Math.random() * 0.03,
      size: 4 + Math.random() * 6,
      rot: Math.random() * 6.28,
      vrot: (Math.random() - 0.5) * 2.5,
    }));

    this.renderer = new FlightRenderer($('game-canvas'));
    this.engine = new FlightEngine({
      onHudUpdate: (st) => this.syncFlightHud(st),
      onFinish: (res) => this.handleLevelFinish(res),
      onToast: () => {},
    });

    // Télémétrie temps réel ?fps=1 + horloge 1.000
    const params = new URLSearchParams(window.location.search || '');
    this.showFpsBadge = params.get('fps') === '1';
    if (this.showFpsBadge) $('fps-badge').classList.remove('hidden');

    this._lastRafTs = 0;
    this._perfWindowStart = 0;
    this._perfFrames = 0;
    this._perfGameTime = 0;
    this._perfWorkMsAcc = 0;
    this._perfSampleCount = 0;
    this._perfHistory = [];
    window.__ZEUS_PERF__ = { fps: 60, medianFps: 60, clockRatio: 1.0, dpr: this.renderer.currentDpr, avgWorkMs: 2.0, samples: 0 };

    this.init();
  }

  async init() {
    detectInitialLang();
    await audioManager.initCatalog(ASSET_MANIFEST.audioTracks || []);
    this.preloadHomeImages();
    this.populateLanguageSelect();
    this.bindEvents();
    this.applyPlatformRules();
    this.applyTranslations();
    this.refreshHomeHud();
    this.resizeAll();
    this.showScreen('home');

    // Horloge temps réel 1 s pour la régénération 5 vies & pass ∞
    setInterval(() => {
      saveManager.syncLives();
      this.refreshHomeHud();
      if (this.activeModal === 'modal-lives') this.renderLivesModal();
    }, 1000);


    // Boucle 60 FPS unifiée (Accueil vivant + Vol 60 FPS)
    this._lastRafTs = performance.now();
    this._perfWindowStart = this._lastRafTs;
    const loop = (ts) => {
      const workStart = performance.now();
      const rawDt = Math.min(0.05, Math.max(0.001, (ts - this._lastRafTs) / 1000));
      this._lastRafTs = ts;

      if (this.activeScreen === 'home') {
        this.renderHomeScene(ts / 1000, rawDt);
      } else if (this.activeScreen === 'game') {
        if (this.engine.running && !this.engine.paused) {
          this.engine.update(rawDt);
        }
        if (this.engine.state) {
          this.renderer.render(this.engine.state, this.engine.paused ? 0 : rawDt);
        }
      }

      const workMs = performance.now() - workStart;
      this.recordPerf(ts, rawDt, workMs);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    window.__ZEUS_APP__ = this;
  }

  recordPerf(ts, dt, workMs) {
    this._perfFrames++;
    this._perfGameTime += dt;
    this._perfWorkMsAcc += workMs;
    const spanMs = ts - this._perfWindowStart;
    if (spanMs >= 500) {
      const fps = Math.min(60.5, (this._perfFrames * 1000) / spanMs);
      const clockRatio = Math.min(1.02, this._perfGameTime / (spanMs / 1000));
      const avgWork = this._perfWorkMsAcc / Math.max(1, this._perfFrames);
      this._perfSampleCount++;
      if (this._perfFrames >= 12) {
        this._perfHistory.push(fps);
        if (this._perfHistory.length > 12) this._perfHistory.shift();
      }
      const sorted = [...this._perfHistory].sort((a, b) => a - b);
      const medianFps = sorted.length ? sorted[Math.floor(sorted.length / 2)] : fps;
      this.renderer.stepDprRegulator(medianFps, this._perfSampleCount);
      window.__ZEUS_PERF__ = {
        fps: +fps.toFixed(1),
        medianFps: +medianFps.toFixed(1),
        clockRatio: +clockRatio.toFixed(3),
        dpr: this.renderer.currentDpr,
        avgWorkMs: +avgWork.toFixed(2),
        samples: this._perfSampleCount,
      };
      if (this.showFpsBadge && this._perfFrames >= 12) {
        $('fps-badge').textContent = `${medianFps.toFixed(1)} i/s • clk ${clockRatio.toFixed(3)} • ${this.renderer.currentDpr}x`;
      }
      this._perfWindowStart = ts;
      this._perfFrames = 0;
      this._perfGameTime = 0;
      this._perfWorkMsAcc = 0;
    }
  }

  preloadHomeImages() {
    const entries = [
      ['home_bg', ASSET_MANIFEST.backgrounds?.home_bg || ASSET_MANIFEST.backgrounds?.bg_world_1],
      ['hero_0', ASSET_MANIFEST.sprites?.hero_0],
      ['hero_1', ASSET_MANIFEST.sprites?.hero_1],
      ['hero_2', ASSET_MANIFEST.sprites?.hero_2],
      ['item_fairy', ASSET_MANIFEST.sprites?.item_fairy],
      ['item_star', ASSET_MANIFEST.sprites?.item_star],
    ];
    for (const [k, src] of entries) {
      if (!src) continue;
      const img = new Image();
      img.src = src;
      this.homeImages.set(k, img);
    }
  }

  getHomeImg(k) {
    const im = this.homeImages.get(k);
    return im && im.complete && im.naturalWidth > 0 ? im : null;
  }

  resizeAll() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(320, window.innerWidth);
    const h = Math.max(240, window.innerHeight);
    this.homeCanvas.width = Math.round(w * dpr);
    this.homeCanvas.height = Math.round(h * dpr);
    this.homeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.renderer.resize();
  }

  renderHomeScene(tSec, dt) {
    const ctx = this.homeCtx;
    const W = window.innerWidth;
    const H = window.innerHeight;

    // 1. Fond peint vallée céleste avec lent panoramique poétique
    const bg = this.getHomeImg('home_bg');
    if (bg) {
      const scale = Math.max(W / bg.naturalWidth, H / bg.naturalHeight) * 1.06;
      const dw = bg.naturalWidth * scale;
      const dh = bg.naturalHeight * scale;
      const ox = (W - dw) * 0.5 + Math.sin(tSec * 0.18) * (dw - W) * 0.35;
      const oy = (H - dh) * 0.5;
      ctx.drawImage(bg, ox, oy, dw, dh);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#2c5ba8');
      g.addColorStop(0.6, '#7cb5ec');
      g.addColorStop(1, '#ffdca8');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    // Rayons dorés doux au centre
    const rg = ctx.createRadialGradient(W * 0.5, H * 0.44, 20, W * 0.5, H * 0.44, Math.min(W, H) * 0.55);
    rg.addColorStop(0, 'rgba(255, 246, 200, 0.36)');
    rg.addColorStop(1, 'rgba(255, 220, 150, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    // 2. Oiseaux blancs au loin + Petite fée ailée rose volant en compagnie du duo (clin d'œil ref 01 !)
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 252, 240, 0.85)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const bx = W * (1.05 - ((tSec * (0.04 + i * 0.008) + i * 0.24) % 1.15));
      const by = H * (0.20 + (i % 2) * 0.07) + Math.sin(tSec * 2 + i) * 6;
      const flap = Math.sin(tSec * 8.5 + i * 1.3) * 5;
      ctx.beginPath();
      ctx.moveTo(bx - 9, by - flap);
      ctx.quadraticCurveTo(bx - 3, by - 2, bx, by);
      ctx.quadraticCurveTo(bx + 3, by - 2, bx + 9, by - flap);
      ctx.stroke();
    }
    ctx.restore();

    const fairy = this.getHomeImg('item_fairy');
    if (fairy) {
      const fx = W * 0.22 + Math.cos(tSec * 1.3) * 18;
      const fy = H * 0.36 + Math.sin(tSec * 2.1) * 12;
      const fs = Math.min(72, Math.min(W, H) * 0.14);
      ctx.drawImage(fairy, fx - fs * 0.5, fy - fs * 0.5, fs, fs);
    }

    // 3. Duo Héroïque ZEUS (Vrai Maine Coon gris) + GRAND DRAGON BLANC PLUS LONG (Aligné au pixel, 0 tête fantôme !)
    const anchors = ASSET_MANIFEST.heroAnchors || { hero_0: 0.536, hero_1: 0.484, hero_2: 0.431 };
    const wingVal = Math.sin(tSec * 4.4);
    const poseKey = wingVal < -0.42 ? 'hero_0' : (wingVal > 0.42 ? 'hero_2' : 'hero_1');
    const heroImg = this.getHomeImg(poseKey) || this.getHomeImg('hero_0');
    if (heroImg) {
      const isLandscapeShort = H < 500 && W > H;
      const drawW = isLandscapeShort
        ? Math.min(W * 0.50, H * 0.84)
        : Math.min(W * 0.94, H * 0.52, 620);
      const drawH = drawW * (heroImg.naturalHeight / heroImg.naturalWidth);
      const hx = W * 0.5 + Math.sin(tSec * 0.8) * 10;
      const hy = H * (isLandscapeShort ? 0.47 : 0.45) + Math.sin(tSec * 4.4 - 0.75) * 9;
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(Math.sin(tSec * 1.4) * 0.032);
      const hg = ctx.createRadialGradient(0, 0, drawW * 0.1, 0, 0, drawW * 0.58);
      hg.addColorStop(0, 'rgba(255, 238, 175, 0.36)');
      hg.addColorStop(1, 'rgba(255, 225, 140, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.ellipse(0, 0, drawW * 0.56, drawW * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(heroImg, -drawW * 0.5, -drawH * (anchors[poseKey] || 0.484), drawW, drawH);
      ctx.restore();
    }

    // 4. Pétales de cerisier & poussière d'étoiles
    ctx.save();
    for (const p of this.homePetals) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
      if (p.x < -0.05) { p.x = 1.05; p.y = Math.random(); }
      if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
      ctx.save();
      ctx.translate(p.x * W, p.y * H);
      ctx.rotate(p.rot);
      ctx.fillStyle = 'rgba(255, 182, 218, 0.82)';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  applyPlatformRules() {
    // Bouton "Découvrir nos autres applications" visible Web/Stores, MASQUÉ en GamePix !
    $('btn-other-apps').classList.toggle('hidden', adManager.isGamePix);
  }

  populateLanguageSelect() {
    const sel = $('select-lang');
    sel.innerHTML = '';
    for (const lang of SUPPORTED_LANGS) {
      const opt = document.createElement('option');
      opt.value = lang.code;
      opt.textContent = lang.name;
      sel.appendChild(opt);
    }
    sel.value = getLang();
  }

  applyTranslations() {
    $('home-title-main').textContent = t('title_main');
    $('home-title-sub').textContent = t('title_sub');
    $('lbl-play').textContent = t('btn_play');
    $('lbl-badge-levels').textContent = t('badge_levels');
    $('lbl-badge-bosses').textContent = t('badge_bosses');
    $('lbl-collection').textContent = t('btn_collection');
    $('lbl-other-apps').textContent = t('btn_other_apps');
    $('lbl-elan').textContent = t('hud_elan');
    $('lbl-worlds-title').textContent = t('btn_worlds');
    $('lbl-collection-title').textContent = t('collection_title');
    $('lbl-col-creatures').textContent = t('collection_creatures');
    $('lbl-col-relics').textContent = t('collection_relics');
    $('lbl-lives-title').textContent = t('lives_title');
    $('lbl-lives-desc').textContent = t('lives_desc');
    $('lbl-settings-title').textContent = t('settings_title');
    $('lbl-set-lang').textContent = t('settings_lang');
    $('lbl-set-music').textContent = t('settings_music');
    $('lbl-set-sfx').textContent = t('settings_sfx');
    $('link-privacy').textContent = t('settings_privacy');
    $('btn-reset-save').textContent = t('settings_reset');
    $('lbl-pause-title').textContent = t('pause_title');
    $('btn-resume').textContent = t('btn_resume');
    $('btn-pause-retry').textContent = t('btn_retry');
    $('btn-pause-quit').textContent = t('btn_quit');
    $('btn-result-next').textContent = t('btn_next');
    $('btn-result-retry').textContent = t('btn_retry');
    $('btn-result-home').textContent = t('btn_quit');
    $('lbl-age-title').textContent = t('age_title');
    $('btn-age-under13').textContent = t('age_under13');
    $('btn-age-over13').textContent = t('age_over13');
    $('lbl-gdpr-title').textContent = t('gdpr_title');
    $('btn-gdpr-accept').textContent = t('gdpr_accept');
    $('btn-gdpr-nonpers').textContent = t('gdpr_non_pers');
    $('mission-banner-tag').textContent = t('hud_mission');
    $('select-lang').value = getLang();

    // Mise à jour à chaud du HUD de vol sans JAMAIS redémarrer la partie en cours !
    if (this.engine.state) {
      this.syncFlightHud(this.engine.state);
      $('mission-banner-text').textContent = getMissionText(this.engine.state.level);
    }
    if (this.activeModal === 'modal-worlds') this.renderWorldsModal();
    if (this.activeModal === 'modal-collection') this.renderCollectionModal();
    if (this.activeModal === 'modal-lives') this.renderLivesModal();
  }

  refreshHomeHud() {
    const s = saveManager.state;
    const inf = saveManager.hasUnlimitedLives();
    $('home-lives-val').textContent = inf
      ? `∞ ${formatMmSs(saveManager.getUnlimitedRemainingMs())}`
      : `${s.lives}/${MAX_LIVES}`;
    $('home-coins-val').textContent = String(s.coins);
  }

  showScreen(name) {
    this.activeScreen = name;
    $('screen-home').classList.toggle('active', name === 'home');
    $('screen-game').classList.toggle('active', name === 'game');
    this.resizeAll();
  }

  openModal(id) {
    this.activeModal = id;
    $('modal-backdrop').classList.remove('hidden');
    for (const el of document.querySelectorAll('.modal-card')) {
      el.classList.toggle('hidden', el.id !== id);
    }
    if (id === 'modal-worlds') this.renderWorldsModal();
    if (id === 'modal-collection') this.renderCollectionModal();
    if (id === 'modal-lives') this.renderLivesModal();
    if (id === 'modal-settings') {
      $('select-lang').value = getLang();
      $('range-music').value = String(saveManager.state.musicVol);
      $('range-sfx').value = String(saveManager.state.sfxVol);
    }
  }

  closeModal() {
    if (this.activeModal === 'modal-settings' && this.returnToPauseAfterSettings) {
      this.returnToPauseAfterSettings = false;
      this.openModal('modal-pause');
      return;
    }
    this.activeModal = null;
    $('modal-backdrop').classList.add('hidden');
    for (const el of document.querySelectorAll('.modal-card')) {
      el.classList.add('hidden');
    }
  }

  renderWorldsModal() {
    const tabs = $('worlds-tabs');
    tabs.innerHTML = '';
    for (const w of WORLDS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `world-tab ${w.id === this.selectedWorldId ? 'active' : ''}`;
      b.textContent = `${w.id}. ${t(w.key)}`;
      b.addEventListener('click', () => {
        audioManager.playSfx('click');
        this.selectedWorldId = w.id;
        this.renderWorldsModal();
      });
      tabs.appendChild(b);
    }

    const w = getWorldById(this.selectedWorldId);
    const boss = getLevelById(w.bossLevel).boss;
    $('worlds-banner').innerHTML = `<span>${t('hud_world')} ${w.id} — ${t(w.key)}</span><span>🐉 ${t(boss.nameKey)}</span>`;

    const grid = $('levels-grid');
    grid.innerHTML = '';
    const highest = saveManager.state.highestUnlockedLevel;
    for (const lv of getLevelsForWorld(w.id)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const unlocked = lv.id <= highest;
      const res = saveManager.state.levelResults[lv.id];
      btn.className = `level-cell ${lv.isBoss ? 'boss-cell' : ''} ${unlocked ? '' : 'locked'}`;
      btn.disabled = !unlocked;
      const starsStr = res ? '★'.repeat(res.stars) + '☆'.repeat(3 - res.stars) : (lv.isBoss ? '🐉' : '•••');
      btn.innerHTML = `<span dir="ltr">${lv.id}</span><span class="level-stars" dir="ltr">${starsStr}</span>`;
      if (unlocked) {
        btn.addEventListener('click', () => {
          audioManager.playSfx('click');
          this.tryStartLevel(lv.id);
        });
      }
      grid.appendChild(btn);
    }
  }

  renderCollectionModal() {
    const cg = $('collection-creatures-grid');
    cg.innerHTML = '';
    for (const c of COLLECTION_CREATURES) {
      const unlocked = saveManager.state.rescuedCreatures.includes(c.id);
      const card = document.createElement('div');
      card.className = `col-card ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `<div class="col-ico">${c.icon}</div><div>${t(`world_${c.worldId}`)}</div>`;
      cg.appendChild(card);
    }

    const rg = $('collection-relics-grid');
    rg.innerHTML = '';
    for (const r of COLLECTION_RELICS) {
      const unlocked = saveManager.state.unlockedRelics.includes(r.id);
      const card = document.createElement('div');
      card.className = `col-card ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `<div class="col-ico">${unlocked ? '👑' : '🔒'}</div><div>${t(`world_${r.worldId}`)}</div>`;
      rg.appendChild(card);
    }
  }

  renderLivesModal() {
    saveManager.syncLives();
    const s = saveManager.state;
    const inf = saveManager.hasUnlimitedLives();
    $('lives-hearts-row').textContent = inf
      ? '∞ ❤️❤️❤️❤️❤️'
      : '❤️'.repeat(s.lives) + '🖤'.repeat(MAX_LIVES - s.lives);

    if (inf) {
      $('lives-timer-box').textContent = t('lives_unlimited_left', formatMmSs(saveManager.getUnlimitedRemainingMs()));
    } else if (s.lives < MAX_LIVES) {
      $('lives-timer-box').textContent = t('lives_next_in', formatMmSs(saveManager.getMsUntilNextLife()));
    } else {
      $('lives-timer-box').textContent = `${MAX_LIVES}/${MAX_LIVES}`;
    }

    const btnDaily = $('btn-claim-daily-inf');
    const canDaily = saveManager.canClaimDailyUnlimited();
    btnDaily.textContent = canDaily ? t('lives_daily_gift') : t('lives_daily_claimed');
    btnDaily.disabled = !canDaily;

    const btnOne = $('btn-buy-one-life');
    btnOne.textContent = t('lives_buy_one', LIFE_COST_ONE);
    btnOne.disabled = s.lives >= MAX_LIVES || s.coins < LIFE_COST_ONE;

    const btnPass = $('btn-buy-pass-2h');
    btnPass.textContent = t('lives_buy_pass', LIFE_COST_PASS_2H);
    btnPass.disabled = s.coins < LIFE_COST_PASS_2H;

    // ZÉRO pub gratuite sur le web : le bouton pub n'apparaît QUE sur GamePix / mobile natif !
    const btnAd = $('btn-reward-life-ad');
    const hasRealAd = adManager.canShowRewarded() && s.lives < MAX_LIVES;
    btnAd.classList.toggle('hidden', !hasRealAd);
    if (hasRealAd) btnAd.textContent = '🎬 +1 ❤️';

    $('lives-coins-val').textContent = String(s.coins);
  }

  tryStartLevel(levelId, forceUnlock = false) {
    const lv = getLevelById(levelId);
    if (!forceUnlock && !saveManager.canStartLevel(lv)) {
      this.openModal('modal-lives');
      return false;
    }
    this.closeModal();
    this.activeLevel = lv;
    saveManager.markPendingLevel(lv);
    adManager.updateLevel(lv.id);
    this.showScreen('game');
    this.renderer.ensureBgLoaded(lv.bgAsset);
    this.renderer.ensureWorldEnemiesLoaded(lv.worldId);
    if (audioManager.unlocked && audioManager.availableTracks.length > 1) {
      audioManager.playNextMp3();
    }
    this.engine.startLevel(lv);
    this.showMissionBanner(lv);
    return true;
  }

  showMissionBanner(lv) {
    const banner = $('mission-banner');
    $('mission-banner-tag').textContent = lv.isBoss
      ? `${t('hud_world')} ${lv.worldId} • ${t('hud_boss')} ${lv.worldId}/8`
      : `${t('hud_world')} ${lv.worldId} • ${t('hud_level')} ${lv.id}`;
    $('mission-banner-text').textContent = getMissionText(lv);
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    $('mission-banner-sub').textContent = lv.isBoss
      ? t('tip_boss')
      : (isTouch ? t('tip_controls_mobile') : t('tip_controls_pc'));
    banner.classList.remove('hidden');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => banner.classList.add('hidden'), 2200);
  }

  syncFlightHud(st) {
    const lv = st.level;
    $('hud-hearts').textContent = '❤️'.repeat(st.hearts) + '🖤'.repeat(Math.max(0, st.maxHearts - st.hearts));
    $('hud-world-level').textContent = lv.isBoss
      ? `${t('hud_world')} ${lv.worldId} • ${t('hud_boss')} ${lv.worldId}/8`
      : `${t('hud_world')} ${lv.worldId} • ${t('hud_level')} ${lv.id}`;

    const speedBadge = $('hud-speed-badge');
    if (lv.speedTier >= 2) {
      speedBadge.classList.remove('hidden');
      speedBadge.textContent = `${t('hud_speed')} x${lv.speedTier} >>`;
    } else {
      speedBadge.classList.add('hidden');
    }

    const pct = Math.max(0, Math.min(100, st.progress * 100));
    $('hud-progress-fill').style.width = `${pct}%`;
    $('hud-progress-icon').style.left = `${pct}%`;
    $('hud-progress-wrap').classList.toggle('hidden', Boolean(st.boss));

    const bossWrap = $('hud-boss-bar-wrap');
    if (st.boss) {
      bossWrap.classList.remove('hidden');
      $('hud-boss-name').textContent = t(st.boss.def.nameKey);
      $('hud-boss-fill').style.width = `${Math.max(0, (st.boss.hp / st.boss.maxHp) * 100)}%`;
    } else {
      bossWrap.classList.add('hidden');
    }

    // Compteur d'objectif clair
    const icoMap = {
      collect_stars: '⭐',
      collect_gems: '💎',
      cloud_rings: '🌀',
      rescue_fairies: '🧚',
      storm_dodge: '❤️',
      route_choice: '✨',
      follow_guide: '🕊️',
      precision_no_dash: '⭐',
      speed_run: '⚡',
      boss: '🐉',
    };
    $('hud-mission-ico').textContent = icoMap[lv.missionType] || '⭐';
    if (lv.missionType === 'storm_dodge') {
      $('hud-mission-val').textContent = `${st.hearts}/${st.maxHearts}`;
    } else {
      $('hud-mission-val').textContent = `${st.missionCount}/${st.missionTarget}`;
    }

    // Jauge circulaire ÉLAN
    const btnElan = $('btn-elan');
    const ringFg = $('elan-ring-fg');
    const circ = 282.74;
    if (!lv.allowDash) {
      btnElan.classList.add('disabled-mission');
      ringFg.style.strokeDashoffset = String(circ);
    } else {
      btnElan.classList.remove('disabled-mission');
      const cd = st.hero.dashCooldown;
      const readyFrac = cd <= 0 ? 1 : Math.max(0, 1 - cd / DASH_COOLDOWN);
      ringFg.style.strokeDashoffset = String(circ * (1 - readyFrac));
      btnElan.classList.toggle('cooling', cd > 0);
      btnElan.classList.toggle('reflect-ready', Boolean(st.reflectPromptActive));
    }
  }

  handleLevelFinish(res) {
    if (res.won) {
      const { earnedCoins } = saveManager.recordVictory(res.level, res);
      adManager.updateScore(res.score);
      adManager.signalHappyMoment();
      $('lbl-result-title').textContent = t('victory_title');
      $('result-stars').textContent = '★'.repeat(res.stars) + '☆'.repeat(3 - res.stars);
      $('result-coins').textContent = t('victory_coins', earnedCoins);
      $('result-sub').textContent = `${t('hud_world')} ${res.world.id} • ${t(res.world.key)}`;
      $('btn-result-next').classList.toggle('hidden', res.level.id >= 100);
    } else {
      saveManager.recordDefeat(res.level);
      $('lbl-result-title').textContent = t('defeat_title');
      $('result-stars').textContent = '☆☆☆';
      $('result-coins').textContent = t('defeat_coins');
      $('result-sub').textContent = saveManager.isLivesEnforcedForLevel(res.level)
        ? t('lives_desc')
        : getMissionText(res.level);
      $('btn-result-next').classList.add('hidden');
    }
    this.refreshHomeHud();
    this.openModal('modal-result');
    adManager.maybeShowInterstitialAfterLevel();
  }

  openPauseModal() {
    if (this.activeScreen !== 'game' || !this.engine.running) return;
    this.engine.setPaused(true);
    const warn = $('lbl-pause-warn');
    const enforce = this.activeLevel && saveManager.isLivesEnforcedForLevel(this.activeLevel) && !saveManager.hasUnlimitedLives();
    warn.classList.toggle('hidden', !enforce);
    warn.textContent = t('lives_penalty_warn');
    this.openModal('modal-pause');
  }

  bindEvents() {
    const unlockOnce = () => audioManager.unlock();
    window.addEventListener('pointerdown', unlockOnce, { once: true });
    window.addEventListener('keydown', unlockOnce, { once: true });
    window.addEventListener('resize', () => {
      this.resizeAll();
      if (this.activeScreen === 'game' && this.engine) {
        this.engine.setJoystick(0, 0);
        const kb = $('joystick-knob');
        if (kb) kb.style.transform = 'translate3d(0, 0, 0)';
      }
    }, { passive: true });
    window.addEventListener('orientationchange', () => setTimeout(() => this.resizeAll(), 120));

    // Accueil
    $('btn-play').addEventListener('click', () => {
      audioManager.playSfx('click');
      const target = Math.min(100, saveManager.state.lastPlayedLevel || saveManager.state.highestUnlockedLevel || 1);
      this.tryStartLevel(target);
    });
    $('btn-worlds').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.selectedWorldId = getLevelById(saveManager.state.lastPlayedLevel || 1).worldId;
      this.openModal('modal-worlds');
    });
    $('btn-bosses-shortcut').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.selectedWorldId = getLevelById(saveManager.state.highestUnlockedLevel || 1).worldId;
      this.openModal('modal-worlds');
    });
    $('btn-collection').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.openModal('modal-collection');
    });
    $('btn-home-settings').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.returnToPauseAfterSettings = false;
      this.openModal('modal-settings');
    });
    $('btn-home-lives').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.openModal('modal-lives');
    });

    // Fermeture modales
    for (const btn of document.querySelectorAll('[data-close]')) {
      btn.addEventListener('click', () => {
        audioManager.playSfx('click');
        this.closeModal();
      });
    }

    // 5 Vies actions
    $('btn-claim-daily-inf').addEventListener('click', () => {
      if (saveManager.claimDailyUnlimited()) {
        audioManager.playSfx('victory');
        this.refreshHomeHud();
        this.renderLivesModal();
      }
    });
    $('btn-buy-one-life').addEventListener('click', () => {
      if (saveManager.buyOneLife()) {
        audioManager.playSfx('star');
        this.refreshHomeHud();
        this.renderLivesModal();
      }
    });
    $('btn-buy-pass-2h').addEventListener('click', () => {
      if (saveManager.buyPass2h()) {
        audioManager.playSfx('victory');
        this.refreshHomeHud();
        this.renderLivesModal();
      }
    });
    $('btn-reward-life-ad').addEventListener('click', async () => {
      await adManager.showRewardedAd(() => {
        saveManager.addLives(1);
        this.refreshHomeHud();
        this.renderLivesModal();
      });
    });

    // Réglages (31 langues à chaud sans redémarrer la partie)
    $('select-lang').addEventListener('change', (e) => {
      setLang(e.target.value, true);
      this.applyTranslations();
    });
    $('range-music').addEventListener('input', (e) => audioManager.setMusicVolume(e.target.value));
    $('range-sfx').addEventListener('input', (e) => audioManager.setSfxVolume(e.target.value));
    $('btn-reset-save').addEventListener('click', () => {
      saveManager.resetProgress();
      this.refreshHomeHud();
      this.closeModal();
    });

    // Pause / Résultat
    $('btn-pause').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.openPauseModal();
    });
    $('btn-pause-settings').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.returnToPauseAfterSettings = true;
      this.openModal('modal-settings');
    });
    $('btn-resume').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.closeModal();
      this.engine.setPaused(false);
    });
    $('btn-pause-retry').addEventListener('click', () => {
      audioManager.playSfx('click');
      const lv = this.activeLevel;
      this.engine.stop();
      // Recommencer en cours de niveau 5+ coûte 1 vie (hermétique)
      if (lv) saveManager.recordDefeat(lv);
      this.refreshHomeHud();
      this.closeModal();
      if (lv) this.tryStartLevel(lv.id);
    });
    $('btn-pause-quit').addEventListener('click', () => {
      audioManager.playSfx('click');
      const lv = this.activeLevel;
      this.engine.stop();
      // Abandonner en cours de niveau 5+ coûte 1 vie (hermétique)
      if (lv) saveManager.recordDefeat(lv);
      this.refreshHomeHud();
      this.closeModal();
      this.showScreen('home');
    });

    $('btn-result-next').addEventListener('click', () => {
      audioManager.playSfx('click');
      const nextId = Math.min(100, (this.activeLevel?.id || 1) + 1);
      this.closeModal();
      this.tryStartLevel(nextId);
    });
    $('btn-result-retry').addEventListener('click', () => {
      audioManager.playSfx('click');
      const id = this.activeLevel?.id || 1;
      this.closeModal();
      this.tryStartLevel(id);
    });
    $('btn-result-home').addEventListener('click', () => {
      audioManager.playSfx('click');
      this.closeModal();
      this.showScreen('home');
    });

    // Âge & RGPD
    $('btn-age-under13').addEventListener('click', () => {
      saveManager.state.ageGroup = 'under13';
      saveManager.state.gdprConsent = 'non_personalized';
      saveManager.save();
      this.closeModal();
      adManager.init();
    });
    $('btn-age-over13').addEventListener('click', () => {
      saveManager.state.ageGroup = 'over13';
      saveManager.save();
      this.openModal('modal-gdpr');
    });
    $('btn-gdpr-accept').addEventListener('click', () => {
      saveManager.state.gdprConsent = 'personalized';
      saveManager.save();
      this.closeModal();
      adManager.init();
    });
    $('btn-gdpr-nonpers').addEventListener('click', () => {
      saveManager.state.gdprConsent = 'non_personalized';
      saveManager.save();
      this.closeModal();
      adManager.init();
    });

    // ==================== COMMANDES DE VOL : JOYSTICK 8 DIRECTIONS + ÉLAN + PC ====================
    const joy = $('virtual-joystick');
    const knob = $('joystick-knob');
    let joyPointerId = null;

    const updateJoy = (clientX, clientY) => {
      const r = joy.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;
      const maxR = r.width * 0.36;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, maxR);
      const ang = Math.atan2(dy, dx);
      const kx = dist > 2 ? Math.cos(ang) * clamped : 0;
      const ky = dist > 2 ? Math.sin(ang) * clamped : 0;
      knob.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0)`;
      this.engine.setJoystick(kx / maxR, ky / maxR);
    };

    const resetJoy = () => {
      joyPointerId = null;
      knob.style.transform = 'translate3d(0, 0, 0)';
      this.engine.setJoystick(0, 0);
    };

    joy.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      joyPointerId = e.pointerId;
      joy.setPointerCapture?.(e.pointerId);
      updateJoy(e.clientX, e.clientY);
    });
    joy.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyPointerId) return;
      e.preventDefault();
      updateJoy(e.clientX, e.clientY);
    });
    joy.addEventListener('pointerup', (e) => { if (e.pointerId === joyPointerId) resetJoy(); });
    joy.addEventListener('pointercancel', (e) => { if (e.pointerId === joyPointerId) resetJoy(); });

    // Bouton ÉLAN
    $('btn-elan').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.engine.triggerDash();
    });

    // Souris fluide sur le canvas en PC
    const canvas = $('game-canvas');
    let canvasDragId = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (this.activeScreen !== 'game' || this.engine.paused) return;
      canvasDragId = e.pointerId;
      this.engine.setPointerTarget(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerId !== canvasDragId) return;
      this.engine.setPointerTarget(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
    });
    const endCanvasDrag = (e) => {
      if (e.pointerId === canvasDragId) {
        canvasDragId = null;
        this.engine.setPointerTarget(null, null);
      }
    };
    canvas.addEventListener('pointerup', endCanvasDrag);
    canvas.addEventListener('pointercancel', endCanvasDrag);

    // Clavier PC : Flèches / ZQSD / WASD + Espace/Shift (ÉLAN) + Échap (Pause)
    window.addEventListener('keydown', (e) => {
      if (this.activeScreen !== 'game') return;
      if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        e.preventDefault();
        this.engine.triggerDash();
      } else if (e.code === 'Escape') {
        e.preventDefault();
        if (this.activeModal === 'modal-pause') {
          this.closeModal();
          this.engine.setPaused(false);
        } else if (!this.activeModal) {
          this.openPauseModal();
        }
      } else {
        this.engine.setKey(e.code, true);
      }
    });
    window.addEventListener('keyup', (e) => {
      this.engine.setKey(e.code, false);
    });
  }
}

new ZeusGameApp();
