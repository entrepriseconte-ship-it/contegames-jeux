// AéroPistils : Brigade des Nuages — Contrôleur Principal UI, Navigation, 31 Langues & API QA
import { AeroGameEngine } from './core/gameEngine.js';
import { preloadCoreSprites } from './core/assetLoader.js';
import { saveStore, LIVES_UNLOCK_LEVEL, MAX_LIVES, COST_ONE_LIFE, COST_PASS_2H } from './core/saveStore.js';
import { WORLDS, getWorldById } from './levels/worlds10.js';
import { BOSSES, getBossByWorld } from './levels/bosses10.js';
import { LEVELS_100, getLevelById, getLevelsForWorld } from './levels/levels100.js';
import { PLANES, UPGRADE_COSTS, getPlaneById } from './data/planes.js';
import { SUPPORTED_LOCALES, setLocale, getLocale, t } from './i18n/i18n.js';
import { audioManager } from './audio/audioManager.js';
import { TRACK_CATALOG, STAGE_TRACKS, BOSS_TRACKS, AVAILABLE_MUSIC_FILES, pickRandomFromPool } from './audio/musicManifest.js';


// Bloque strictement le menu contextuel clic droit (règle studio PC)
window.addEventListener('contextmenu', (e) => e.preventDefault());

const $ = (id) => document.getElementById(id);

const screens = {
  home: $('screen-home'),
  map: $('screen-map'),
  hud: $('screen-hud'),
};

let currentScreen = 'home';
let activeModalType = null;
let selectedMapWorld = 1;
let livesPendingLevelId = null;
let lastLivesModalSig = '';

const COIN_ICON_HTML = '<img src="assets/sprites/icon_coin_3d.webp" alt="" class="ico-coin-inline" />';

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}h ${mm}:${ss}` : `${mm}:${ss}`;
}

function formatLivesBadgeText(st, compact = false) {
  if (st.unlimited) return `∞ ${formatDuration(st.unlimitedRemainingMs)}`;
  if (!compact && st.count < st.max && st.nextRegenInMs > 0) {
    return `${st.count}/${st.max} · ${formatDuration(st.nextRegenInMs)}`;
  }
  return `${st.count}/${st.max}`;
}

function refreshLivesBadges() {
  const st = saveStore.getLivesStatus();
  const homeEl = $('home-lives-count');
  if (homeEl) homeEl.textContent = formatLivesBadgeText(st, false);
  const mapEl = $('map-lives-count');
  if (mapEl) mapEl.textContent = formatLivesBadgeText(st, true);
  if (activeModalType === 'lives') {
    const sig = `${st.count}:${st.unlimited ? 1 : 0}:${st.canClaimDailyGift ? 1 : 0}:${saveStore.data.coins}`;
    if (sig !== lastLivesModalSig) {
      openLivesModal(livesPendingLevelId);
    } else {
      const timerEl = $('lives-timer-text');
      if (timerEl) {
        timerEl.textContent = st.unlimited
          ? t('lives_unlimited_active', { time: formatDuration(st.unlimitedRemainingMs) })
          : (st.count < st.max
            ? t('lives_next_in', { time: formatDuration(st.nextRegenInMs) })
            : t('lives_full'));
      }
    }
  }
}

const engine = new AeroGameEngine($('game-canvas'), {
  onHudUpdate: (snap) => updateHud(snap),
  onBossIntroStart: (bossDef) => {
    $('boss-intro-name').textContent = t(bossDef.key);
    $('boss-intro-banner').classList.remove('hidden');
  },
  onBossIntroEnd: () => {
    $('boss-intro-banner').classList.add('hidden');
  },
  onVictory: (data) => {
    const coinsEarned = saveStore.computeWinCoins(data.levelId, data.stars);
    const enriched = { ...data, coinsEarned };
    saveStore.recordLevelWin(enriched);
    refreshHomeUI();
    openVictoryModal(enriched);
  },
  onDefeat: (data) => {
    const lifeRes = saveStore.consumeLifeOnDefeat(data.levelId);
    refreshLivesBadges();
    openDefeatModal({ ...data, lifeRes });
  },
  onTogglePause: () => {
    if (activeModalType === 'pause') {
      closeModal();
      engine.setPaused(false);
    } else if (!activeModalType) {
      engine.setPaused(true);
      openPauseModal();
    }
  },
});

function showScreen(name) {
  currentScreen = name;
  for (const [k, el] of Object.entries(screens)) {
    el.classList.toggle('active', k === name);
  }
  if (name === 'home') {
    engine.stop();
    refreshHomeUI();
    audioManager.playContextMusic(0, false);
  } else if (name === 'map') {
    engine.stop();
    renderWorldMap();
    audioManager.playContextMusic(0, false);
  } else if (name === 'hud') {
    updateTouchJoystickVisibility();
  }
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $('home-subtitle').textContent = t('subtitle');
  $('btn-home-playlist')?.setAttribute('title', t('playlist_btn'));
  $('btn-home-playlist')?.setAttribute('aria-label', t('playlist_btn'));
  $('btn-home-daily')?.setAttribute('title', t('daily_btn'));
  $('btn-home-daily')?.setAttribute('aria-label', t('daily_btn'));
  $('btn-home-settings')?.setAttribute('title', t('settings_btn'));
  $('btn-home-settings')?.setAttribute('aria-label', t('settings_btn'));
  $('btn-home-lives')?.setAttribute('aria-label', t('lives_modal_title'));
  $('btn-map-lives')?.setAttribute('aria-label', t('lives_modal_title'));
  $('btn-map-back')?.setAttribute('aria-label', t('back_home'));
  $('btn-map-hangar')?.setAttribute('aria-label', t('hangar_btn'));
  $('btn-hud-pause')?.setAttribute('aria-label', t('pause_title'));
  $('btn-special')?.setAttribute('aria-label', t('special_ready'));
  refreshHomeUI();
  if (currentScreen === 'map') {
    renderWorldMap();
  } else if (currentScreen === 'hud' && engine.state !== 'idle') {
    hudCache.clear();
    updateHud(engine.getHudSnapshot());
    if (engine.boss) $('boss-intro-name').textContent = t(engine.boss.def.key);
  }
}

function refreshHomeUI() {
  const s = saveStore.data;
  const plane = getPlaneById(s.selectedPlane);
  $('home-plane-img').src = plane.sprite;
  const skinId = s.planeSkins?.[plane.id] || 'classic';
  const skin = plane.skins.find((sk) => sk.id === skinId) || plane.skins[0];
  $('home-plane-img').style.filter = (skin.hue || skin.sat !== 1)
    ? `hue-rotate(${skin.hue}deg) saturate(${skin.sat}) drop-shadow(0 16px 14px rgba(10, 28, 68, 0.38))`
    : 'drop-shadow(0 16px 14px rgba(10, 28, 68, 0.38))';

  $('home-stars-count').textContent = `${saveStore.getTotalStars()} / 300`;
  $('home-coins-count').textContent = String(s.coins);
  refreshLivesBadges();
  const nextLv = getLevelById(s.highestUnlocked);
  $('lbl-home-play').textContent = `${t('play')} • ${nextLv.code}`;

  $('daily-dot').classList.toggle('hidden', !saveStore.canClaimDailyChest());

}

// ============ CARTE VERTICALE DES 10 MONDES & 100 NIVEAUX ============
function renderWorldMap() {
  const s = saveStore.data;
  const highestWorld = Math.ceil(s.highestUnlocked / 10);
  $('map-world-badge').textContent = t('world_label', { n: highestWorld });
  $('map-level-badge').textContent = t('level_label', { n: s.highestUnlocked });
  const nextLv = getLevelById(s.highestUnlocked);
  $('lbl-map-quick-play').textContent = `${t('play')} • ${nextLv.code}`;

  const svg = $('map-path-svg');
  const layer = $('map-nodes-layer');
  svg.innerHTML = '';
  layer.innerHTML = '';

  // Chemin doré lumineux reliant les 10 îles du bas (Monde 1) au sommet (Monde 10)
  const pts = WORLDS.map((w) => ({ x: w.mapPos.x * 1000, y: w.mapPos.y * 1778 }));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const cy = (prev.y + cur.y) / 2;
    d += ` C ${prev.x} ${cy}, ${cur.x} ${cy}, ${cur.x} ${cur.y}`;
  }
  svg.innerHTML = `
    <path d="${d}" fill="none" stroke="rgba(22, 46, 98, 0.55)" stroke-width="18" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#ffe794" stroke-width="9" stroke-dasharray="14 14" stroke-linecap="round"/>
  `;

  for (const w of WORLDS) {
    const firstLevelOfWorld = (w.id - 1) * 10 + 1;
    const unlocked = s.highestUnlocked >= firstLevelOfWorld;
    const isCurrent = highestWorld === w.id;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `world-node-btn ${unlocked ? '' : 'locked'} ${isCurrent ? 'current' : ''}`;
    btn.style.left = `${w.mapPos.x * 100}%`;
    btn.style.top = `${w.mapPos.y * 100}%`;
    btn.dataset.worldId = String(w.id);
    btn.innerHTML = `
      <span class="world-node-num text-3d-ivory">${w.id}</span>
      <span class="world-node-tag text-3d-gold-sm">${t(w.key)}</span>
    `;
    btn.addEventListener('click', () => {
      audioManager.unlock();
      audioManager.playSfx('click');
      selectedMapWorld = w.id;
      openWorldLevelsModal(w.id);
    });
    layer.appendChild(btn);
  }

  // Scrolle doucement vers le monde actif
  requestAnimationFrame(() => {
    const scrollEl = $('map-scroll');
    const targetW = getWorldById(highestWorld);
    const totalH = scrollEl.scrollHeight;
    scrollEl.scrollTop = Math.max(0, totalH * targetW.mapPos.y - scrollEl.clientHeight * 0.55);
  });
}

// ============ HUD EN JEU ============
let lastHeartsHtml = '';
// Le HUD est mis à jour 60 fois par seconde : on n'écrit dans la page QUE ce qui a changé
// (évite de recalculer la mise en page à chaque image -> 60 FPS tenus sur téléphone moyen de gamme).
const hudCache = new Map();
function setHudText(id, value) {
  if (hudCache.get(id) === value) return;
  hudCache.set(id, value);
  $(id).textContent = value;
}
function setHudStyle(id, prop, value) {
  const k = `${id}.${prop}`;
  if (hudCache.get(k) === value) return;
  hudCache.set(k, value);
  $(id).style[prop] = value;
}
function updateHud(snap) {
  setHudText('hud-stage', t('stage_short', { code: snap.levelCode }));
  setHudText('hud-score', String(snap.score).padStart(7, '0'));
  setHudStyle('hud-progress-fill', 'width', `${Math.round(snap.progressRatio * 100)}%`);

  // Cœurs rubis 3D
  const heartsKey = `${snap.hp}/${snap.maxHp}`;
  if (heartsKey !== lastHeartsHtml) {
    lastHeartsHtml = heartsKey;
    const container = $('hud-hearts');
    container.innerHTML = '';
    for (let i = 0; i < snap.maxHp; i++) {
      const img = document.createElement('img');
      img.src = 'assets/sprites/icon_heart_3d.webp';
      img.alt = '';
      img.className = `hud-heart-icon ${i < snap.hp ? '' : 'empty'}`;
      container.appendChild(img);
    }
  }

  // Jauge Spéciale circulaire
  const pct = snap.specialCharge;
  setHudText('special-pct', `${pct}%`);
  const circ = 276.46;
  setHudStyle('special-ring-fg', 'strokeDashoffset', String(Math.round(circ * (1 - pct / 100) * 10) / 10));
  if (hudCache.get('ready') !== (pct >= 100)) { hudCache.set('ready', pct >= 100); $('btn-special').classList.toggle('ready', pct >= 100); }

  // Barre de Boss sculptée
  const bossOn = Boolean(snap.boss);
  if (hudCache.get('bossOn') !== bossOn) {
    hudCache.set('bossOn', bossOn);
    screens.hud.classList.toggle('boss-active', bossOn);
    $('hud-boss-wrap').classList.toggle('hidden', !bossOn);
  }
  if (snap.boss) {
    setHudStyle('hud-boss-fill', 'width', `${Math.round(snap.boss.hpRatio * 100)}%`);
    setHudText('hud-boss-name', t(snap.boss.key));
    setHudText('hud-boss-phase', t('boss_phase', { n: snap.boss.phase }));
  }

  // Buffs Prismes actifs
  const buffs = [];
  if (snap.fanTimer > 0) buffs.push({ img: 'assets/sprites/prism_fan.webp', sec: Math.ceil(snap.fanTimer) });
  if (snap.droneTimer > 0) buffs.push({ img: 'assets/sprites/prism_drone.webp', sec: Math.ceil(snap.droneTimer) });
  if (snap.shieldHits > 0) buffs.push({ img: 'assets/sprites/prism_shield.webp', sec: `×${snap.shieldHits}` });
  if (snap.beamTimer > 0) buffs.push({ img: 'assets/sprites/prism_beam.webp', sec: Math.ceil(snap.beamTimer) });
  const buffBox = $('hud-active-buffs');
  const sig = buffs.map((b) => `${b.img}:${b.sec}`).join('|');
  if (buffBox.dataset.sig !== sig) {
    buffBox.dataset.sig = sig;
    buffBox.innerHTML = buffs.map((b) => `<div class="buff-chip"><img src="${b.img}" alt="" /><span class="text-3d-white-xs">${b.sec}${typeof b.sec === 'number' ? 's' : ''}</span></div>`).join('');
  }
}

function updateTouchJoystickVisibility() {
  const showJoy = saveStore.data.settings.joystickMode === 'joystick';
  $('touch-joystick').classList.toggle('hidden', !showJoy);
}

// ============ MODALES SCULPTÉES EN 3 TRANCHES ============
function openModal(type, title, bodyHtml, footerHtml) {
  activeModalType = type;
  $('modal-title').textContent = title;
  $('modal-body').innerHTML = bodyHtml;
  $('modal-footer').innerHTML = footerHtml;
  $('modal-backdrop').classList.remove('hidden');
}

function closeModal() {
  activeModalType = null;
  $('modal-backdrop').classList.add('hidden');
}

function openWorldLevelsModal(worldId) {
  const w = getWorldById(worldId);
  const levels = getLevelsForWorld(worldId);
  const s = saveStore.data;
  const cells = levels.map((lv) => {
    const unlocked = lv.id <= s.highestUnlocked;
    const rec = s.levels[String(lv.id)] || { stars: 0 };
    const starsHtml = [1, 2, 3].map((k) => `<img src="assets/sprites/icon_star_3d.webp" alt="" class="${k <= rec.stars ? '' : 'dim'}" />`).join('');
    return `
      <button type="button" class="level-cell-btn ${unlocked ? '' : 'locked'}" data-lv="${lv.id}" ${unlocked ? '' : 'disabled'}>
        <span class="text-3d-ivory" style="font-size:1.05rem">${lv.stage}</span>
        <div class="level-cell-stars">${starsHtml}</div>
      </button>
    `;
  }).join('');

  const boss = getBossByWorld(worldId);
  const body = `
    <div class="ornate-card" style="text-align:center">
      <div class="text-3d-gold-sm">${t('select_level_world')}</div>
      <div style="font-size:0.84rem;opacity:0.9;margin-top:4px">${t('stage_tag_boss')} : ${t(boss.key)}</div>
    </div>
    <div class="level-grid-10">${cells}</div>
  `;
  const footer = `<button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`;
  openModal('world_levels', `${w.id}. ${t(w.key)}`, body, footer);

  $('m-close').addEventListener('click', () => { audioManager.playSfx('click'); closeModal(); });
  $('modal-body').querySelectorAll('[data-lv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.lv);
      audioManager.playSfx('click');
      closeModal();
      launchLevel(id);
    });
  });
}

async function launchLevel(levelId) {
  saveStore.syncLives();
  if (!saveStore.canPlayLevel(levelId)) {
    openLivesModal(levelId);
    return false;
  }
  audioManager.unlock();
  closeModal();
  showScreen('hud');
  $('boss-intro-banner').classList.add('hidden');
  await engine.startLevel(levelId, saveStore.data);
  return true;
}

// ============ MODALE 5 VIES SCULPTÉE 3D (NIVEAU 5+) ============
function openLivesModal(pendingLevelId = null) {
  livesPendingLevelId = pendingLevelId;
  const st = saveStore.getLivesStatus();
  const s = saveStore.data;
  lastLivesModalSig = `${st.count}:${st.unlimited ? 1 : 0}:${st.canClaimDailyGift ? 1 : 0}:${s.coins}`;

  const heartsHtml = Array.from({ length: MAX_LIVES }, (_, idx) => {
    const filled = st.unlimited || idx < st.count;
    return `<img src="assets/sprites/icon_heart_3d.webp" alt="" class="lives-heart-lg ${filled ? (st.unlimited ? 'unlimited' : '') : 'empty'}" />`;
  }).join('');

  const timerLabel = st.unlimited
    ? t('lives_unlimited_active', { time: formatDuration(st.unlimitedRemainingMs) })
    : (st.count < st.max
      ? t('lives_next_in', { time: formatDuration(st.nextRegenInMs) })
      : t('lives_full'));

  const canBuyOne = !st.unlimited && st.count < st.max && s.coins >= COST_ONE_LIFE;
  const canBuyPass = s.coins >= COST_PASS_2H;
  const canPlayPending = Boolean(pendingLevelId && saveStore.canPlayLevel(pendingLevelId));

  const body = `
    <div class="ornate-card lives-summary-card" style="text-align:center">
      <div class="lives-hearts-row">${heartsHtml}</div>
      <div id="lives-timer-text" class="text-3d-gold-sm" style="font-size:0.96rem">${timerLabel}</div>
      <div class="lives-meta-row">
        <div class="plaque-mini lives-coins-plaque"><img src="assets/sprites/icon_coin_3d.webp" alt="" class="ico-3d coin-ico" /><span class="text-3d-white">${s.coins} ${t('coins_label')}</span></div>
      </div>
      <div class="lives-hint-text">${t('lives_rule_hint')}</div>
    </div>

    <div class="lives-actions-grid">
      <div class="ornate-card lives-action-row lives-gift-card">
        <div class="lives-action-label text-3d-gold-sm">${st.canClaimDailyGift ? t('lives_daily_gift') : t('lives_daily_gift_claimed')}</div>
        <button type="button" id="lives-btn-gift" class="btn-sculpt-gold lives-action-btn" ${st.canClaimDailyGift ? '' : 'disabled'}>
          <span class="text-3d-ivory">${st.canClaimDailyGift ? t('claim') : t('claimed')}</span>
        </button>
      </div>


      <div class="ornate-card lives-action-row">
        <div class="lives-action-label text-3d-white" style="font-size:0.84rem">${t('lives_buy_one', { n: COST_ONE_LIFE })}</div>
        <button type="button" id="lives-btn-buy1" class="btn-sculpt-blue lives-action-btn" ${canBuyOne ? '' : 'disabled'}>
          <span class="text-3d-gold price-coin-wrap">${COST_ONE_LIFE}${COIN_ICON_HTML}</span>
        </button>
      </div>

      <div class="ornate-card lives-action-row">
        <div class="lives-action-label text-3d-gold-sm">${t('lives_buy_pass', { n: COST_PASS_2H })}</div>
        <button type="button" id="lives-btn-pass2h" class="btn-sculpt-gold lives-action-btn" ${canBuyPass ? '' : 'disabled'}>
          <span class="text-3d-ivory price-coin-wrap">${COST_PASS_2H}${COIN_ICON_HTML}</span>
        </button>
      </div>
    </div>
  `;

  const footer = canPlayPending
    ? `<button type="button" id="lives-btn-play-pending" class="btn-sculpt-gold btn-sm"><span class="text-3d-ivory">${t('play')}</span></button>
       <button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`
    : `<button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`;

  const title = (st.count === 0 && !st.unlimited) ? t('lives_modal_title_empty') : t('lives_modal_title');
  openModal('lives', title, body, footer);

  $('lives-btn-gift')?.addEventListener('click', () => {
    if (saveStore.claimDailyUnlimitedGift()) {
      audioManager.playSfx('prism');
      refreshHomeUI();
      openLivesModal(livesPendingLevelId);
    }
  });
  $('lives-btn-buy1')?.addEventListener('click', () => {
    if (saveStore.buyOneLife()) {
      audioManager.playSfx('prism');
      refreshHomeUI();
      openLivesModal(livesPendingLevelId);
    }
  });
  $('lives-btn-pass2h')?.addEventListener('click', () => {
    if (saveStore.buyUnlimitedPass2h()) {
      audioManager.playSfx('prism');
      refreshHomeUI();
      openLivesModal(livesPendingLevelId);
    }
  });
  $('lives-btn-play-pending')?.addEventListener('click', () => {
    audioManager.playSfx('click');
    const lv = livesPendingLevelId;
    livesPendingLevelId = null;
    launchLevel(lv);
  });
  $('m-close').addEventListener('click', () => {
    audioManager.playSfx('click');
    livesPendingLevelId = null;
    closeModal();
    refreshHomeUI();
  });
}

// Abandonner une partie en cours (Recommencer / Carte depuis la pause) compte comme un raté dès le niveau 5
// (sinon on contourne les 5 vies en recommençant juste avant de perdre). Niveaux 1-4 et pass ∞ : gratuit.
function abandonCostsLife() {
  const lv = engine.level?.id || 1;
  const inProgress = engine.state === 'playing' || engine.state === 'boss_intro';
  return inProgress && lv >= LIVES_UNLOCK_LEVEL && !saveStore.isUnlimitedLives();
}

function applyAbandonPenalty() {
  if (!abandonCostsLife()) return;
  saveStore.consumeLifeOnDefeat(engine.level.id);
  engine.stop();
  refreshLivesBadges();
}

function openPauseModal() {
  const cost = abandonCostsLife() ? '<span class="pause-life-cost" aria-hidden="true">−1 ❤️</span>' : '';
  const body = `
    <div class="btn-stack">
      <button id="p-resume" class="btn-sculpt-gold btn-lg" type="button"><span class="text-3d-ivory">${t('resume')}</span></button>
      <button id="p-restart" class="btn-sculpt-blue btn-sm" type="button"><span class="text-3d-gold">${t('restart')}</span>${cost}</button>
      <button id="p-settings" class="btn-sculpt-blue btn-sm" type="button"><span class="text-3d-gold">${t('settings_btn')}</span></button>
      <button id="p-map" class="btn-sculpt-blue btn-sm" type="button"><span class="text-3d-gold">${t('back_map')}</span>${cost}</button>
    </div>
  `;
  openModal('pause', t('pause_title'), body, '');
  $('p-resume').addEventListener('click', () => { audioManager.playSfx('click'); closeModal(); engine.setPaused(false); });
  $('p-restart').addEventListener('click', () => { audioManager.playSfx('click'); applyAbandonPenalty(); launchLevel(engine.level.id); });
  $('p-settings').addEventListener('click', () => { audioManager.playSfx('click'); openSettingsModal(true); });
  $('p-map').addEventListener('click', () => { audioManager.playSfx('click'); applyAbandonPenalty(); closeModal(); showScreen('map'); });
}

function openVictoryModal(data) {
  const starsHtml = [1, 2, 3].map((k) => `<img src="assets/sprites/icon_star_3d.webp" alt="" class="victory-star ${k <= data.stars ? '' : 'dim'}" />`).join('');
  const body = `
    <div class="victory-stars-row">${starsHtml}</div>
    <div class="ornate-card">
      <div class="stat-row"><span>${t('stage_short', { code: getLevelById(data.levelId).code })}</span><span class="text-3d-gold-sm">${t(getWorldById(data.worldId).key)}</span></div>
      <div class="stat-row"><span>${t('score_label')}</span><span class="text-3d-white">${data.score}</span></div>
      <div class="stat-row"><span>${t('coins_label')}</span><span id="v-coins-val" class="text-3d-gold-sm">${t('reward_coins', { n: data.coinsEarned })}</span></div>
    </div>
    <div class="btn-stack">
      ${data.levelId < 100 ? `<button id="v-next" class="btn-sculpt-gold btn-lg" type="button"><span class="text-3d-ivory">${t('next_level')}</span></button>` : ''}
    </div>
  `;
  const footer = `<button id="v-map" class="btn-sculpt-blue btn-sm" type="button"><span class="text-3d-gold">${t('back_map')}</span></button>`;
  openModal('victory', t('victory_title'), body, footer);

  $('v-next')?.addEventListener('click', async () => {
    audioManager.playSfx('click');
    launchLevel(data.levelId + 1);
  });
  $('v-map').addEventListener('click', async () => {
    audioManager.playSfx('click');
    closeModal();
    showScreen('map');
  });
}

function openDefeatModal(data) {
  const lifeRes = data.lifeRes || { lost: false, status: saveStore.getLivesStatus() };
  const st = lifeRes.status || saveStore.getLivesStatus();
  const lifeBadgeText = data.levelId < LIVES_UNLOCK_LEVEL
    ? t('lives_free_stage')
    : (st.unlimited
      ? t('lives_unlimited_active', { time: formatDuration(st.unlimitedRemainingMs) })
      : t('lives_lost_notice', { n: st.count }));

  const body = `
    <div class="ornate-card" style="text-align:center">
      <div class="text-3d-white" style="font-size:1.15rem">${t('score_label')} : ${data.score}</div>
      <div class="text-3d-gold-sm" style="margin-top:6px">${lifeBadgeText}</div>
      <p style="margin:8px 0 0;font-size:0.9rem;opacity:0.92">${t('defeat_hint')}</p>
    </div>
    <div class="btn-stack">
      <button id="d-retry" class="btn-sculpt-blue btn-sm" type="button"><span class="text-3d-gold">${t('restart')}</span></button>
    </div>
  `;
  const footer = `<button id="d-map" class="btn-sculpt-blue btn-sm" type="button"><span class="text-3d-gold">${t('back_map')}</span></button>`;
  openModal('defeat', t('defeat_title'), body, footer);

  $('d-retry').addEventListener('click', () => { audioManager.playSfx('click'); launchLevel(data.levelId); });
  $('d-map').addEventListener('click', () => { audioManager.playSfx('click'); closeModal(); showScreen('map'); });
}

// ============ HANGAR (5 AVIONS ÉQUILIBRÉS + AMÉLIORATIONS + SKINS) ============
function openHangarModal() {
  const s = saveStore.data;
  const cards = PLANES.map((pl) => {
    const owned = s.unlockedPlanes.includes(pl.id);
    const equipped = s.selectedPlane === pl.id;
    const up = s.upgrades[pl.id] || { fire: 0, engine: 0, prism: 0 };
    const activeSkin = s.planeSkins?.[pl.id] || 'classic';
    const ownedSkins = s.unlockedSkins?.[pl.id] || ['classic'];

    const upHtml = owned ? `
      <div class="hangar-upgrade-row">
        ${['fire', 'engine', 'prism'].map((stat) => {
          const lv = up[stat] || 0;
          const cost = UPGRADE_COSTS[lv];
          const label = t(`upgrade_${stat}`);
          return `<button type="button" class="mini-pill-btn" data-up-plane="${pl.id}" data-up-stat="${stat}" ${!cost || s.coins < cost ? 'disabled' : ''}>
            <span>${label} ${lv}/4</span>
            <span class="price-coin-wrap">${cost ? `${cost}${COIN_ICON_HTML}` : t('max_level')}</span>
          </button>`;
        }).join('')}
      </div>
      <div class="skins-row">
        ${pl.skins.map((sk) => {
          const skOwned = ownedSkins.includes(sk.id);
          const skActive = activeSkin === sk.id;
          return `<button type="button" class="mini-pill-btn ${skActive ? 'active-skin' : ''}" data-skin-plane="${pl.id}" data-skin-id="${sk.id}" ${!skOwned && s.coins < sk.cost ? 'disabled' : ''}>
            <span class="price-coin-wrap">${t(sk.nameKey)}${skOwned ? '' : ` · ${sk.cost}${COIN_ICON_HTML}`}</span>
          </button>`;
        }).join('')}
      </div>
    ` : '';

    return `
      <div class="ornate-card hangar-plane-card">
        <div class="hangar-plane-top">
          <img src="${pl.sprite}" alt="${t(pl.nameKey)}" class="hangar-plane-sprite" />
          <div style="flex:1">
            <div class="text-3d-gold" style="text-align:start;font-size:1.1rem">${t(pl.nameKey)}</div>
            <div style="font-size:0.82rem;opacity:0.9;margin:3px 0 8px">${t(pl.descKey)}</div>
            ${owned
              ? `<button type="button" class="mini-pill-btn ${equipped ? 'active-skin' : ''}" data-equip="${pl.id}">${equipped ? t('selected_plane') : t('select_plane')}</button>`
              : `<button type="button" class="mini-pill-btn" data-buy="${pl.id}" ${s.coins < pl.unlockCost ? 'disabled' : ''}><span class="price-coin-wrap">${t('unlock_plane', { n: pl.unlockCost })}${COIN_ICON_HTML}</span></button>`
            }
          </div>
        </div>
        ${upHtml}
      </div>
    `;
  }).join('');

  const body = `
    <div style="display:flex;justify-content:center">
      <div class="plaque-mini"><img src="assets/sprites/icon_coin_3d.webp" alt="" class="ico-3d coin-ico" /><span class="text-3d-white">${s.coins} ${t('coins_label')}</span></div>
    </div>
    ${cards}
  `;
  const footer = `<button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`;
  openModal('hangar', t('hangar_title'), body, footer);

  $('m-close').addEventListener('click', () => { audioManager.playSfx('click'); closeModal(); refreshHomeUI(); });

  $('modal-body').querySelectorAll('[data-equip]').forEach((b) => {
    b.addEventListener('click', () => {
      audioManager.playSfx('click');
      s.selectedPlane = b.dataset.equip;
      saveStore.save();
      openHangarModal();
    });
  });

  $('modal-body').querySelectorAll('[data-buy]').forEach((b) => {
    b.addEventListener('click', () => {
      const pl = getPlaneById(b.dataset.buy);
      if (s.coins >= pl.unlockCost && !s.unlockedPlanes.includes(pl.id)) {
        audioManager.playSfx('prism');
        s.coins -= pl.unlockCost;
        s.unlockedPlanes.push(pl.id);
        s.selectedPlane = pl.id;
        s.upgrades[pl.id] = { fire: 0, engine: 0, prism: 0 };
        s.planeSkins[pl.id] = 'classic';
        s.unlockedSkins[pl.id] = ['classic'];
        saveStore.save();
        openHangarModal();
      }
    });
  });

  $('modal-body').querySelectorAll('[data-up-plane]').forEach((b) => {
    b.addEventListener('click', () => {
      const pid = b.dataset.upPlane;
      const stat = b.dataset.upStat;
      s.upgrades[pid] = s.upgrades[pid] || { fire: 0, engine: 0, prism: 0 };
      const cur = s.upgrades[pid][stat] || 0;
      const cost = UPGRADE_COSTS[cur];
      if (cost && s.coins >= cost) {
        audioManager.playSfx('prism');
        s.coins -= cost;
        s.upgrades[pid][stat] = cur + 1;
        saveStore.save();
        openHangarModal();
      }
    });
  });

  $('modal-body').querySelectorAll('[data-skin-plane]').forEach((b) => {
    b.addEventListener('click', () => {
      const pid = b.dataset.skinPlane;
      const sid = b.dataset.skinId;
      const pl = getPlaneById(pid);
      const sk = pl.skins.find((x) => x.id === sid);
      s.unlockedSkins[pid] = s.unlockedSkins[pid] || ['classic'];
      if (s.unlockedSkins[pid].includes(sid)) {
        audioManager.playSfx('click');
        s.planeSkins[pid] = sid;
        saveStore.save();
        openHangarModal();
      } else if (sk && s.coins >= sk.cost) {
        audioManager.playSfx('prism');
        s.coins -= sk.cost;
        s.unlockedSkins[pid].push(sid);
        s.planeSkins[pid] = sid;
        saveStore.save();
        openHangarModal();
      }
    });
  });
}

// ============ GALERIE DES 10 BOSS ============
function openGalleryModal() {
  const defeated = saveStore.data.bossesDefeated;
  const grid = BOSSES.map((b) => {
    const ok = defeated.includes(b.worldId);
    return `
      <div class="ornate-card boss-card ${ok ? '' : 'locked'}">
        <img src="${b.sprite}" alt="${t(b.key)}" />
        <div class="text-3d-gold-sm">${t(b.key)}</div>
        <div style="font-size:0.76rem;opacity:0.88">${ok ? t('boss_defeated') : t('boss_locked', { n: b.worldId })}</div>
      </div>
    `;
  }).join('');
  const footer = `<button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`;
  openModal('gallery', t('gallery_title'), `<div class="boss-gallery-grid">${grid}</div>`, footer);
  $('m-close').addEventListener('click', () => { audioManager.playSfx('click'); closeModal(); });
}

// ============ DÉFIS DU JOUR & COFFRE 7 JOURS SAIN ============
function openDailyModal() {
  saveStore.ensureDailyReset();
  const s = saveStore.data;
  const canChest = saveStore.canClaimDailyChest();
  const quests = [
    { id: 'q_enemies', label: t('daily_enemies', { cur: Math.min(25, s.daily.progress.enemies), max: 25 }), done: s.daily.progress.enemies >= 25, reward: 15 },
    { id: 'q_prisms', label: t('daily_prisms', { cur: Math.min(6, s.daily.progress.prisms), max: 6 }), done: s.daily.progress.prisms >= 6, reward: 20 },
    { id: 'q_levels', label: t('daily_levels', { cur: Math.min(2, s.daily.progress.levels), max: 2 }), done: s.daily.progress.levels >= 2, reward: 25 },
  ];

  const body = `
    <div class="ornate-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <div>
        <div class="text-3d-gold-sm" style="text-align:start">${t('daily_chest', { n: (s.streak.dayIndex % 7) + 1 })}</div>
        <div style="font-size:0.82rem;opacity:0.9">${t('coins_label')} +${[15, 20, 25, 30, 35, 45, 60][s.streak.dayIndex % 7]}</div>
      </div>
      <button type="button" id="btn-claim-chest" class="mini-pill-btn ${canChest ? 'active-skin' : ''}" ${canChest ? '' : 'disabled'}>
        ${canChest ? t('claim') : t('claimed')}
      </button>
    </div>
    ${quests.map((q) => {
      const claimed = s.daily.completedIds.includes(q.id);
      return `
        <div class="ornate-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div style="font-size:0.86rem">${q.label} <span class="text-3d-gold-sm">(+${q.reward})</span></div>
          <button type="button" class="mini-pill-btn ${q.done && !claimed ? 'active-skin' : ''}" data-q="${q.id}" data-r="${q.reward}" ${!q.done || claimed ? 'disabled' : ''}>
            ${claimed ? t('claimed') : t('claim')}
          </button>
        </div>
      `;
    }).join('')}
  `;
  const footer = `<button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`;
  openModal('daily', t('daily_title'), body, footer);

  $('m-close').addEventListener('click', () => { audioManager.playSfx('click'); closeModal(); refreshHomeUI(); });
  $('btn-claim-chest').addEventListener('click', () => {
    if (saveStore.claimDailyChest()) {
      audioManager.playSfx('prism');
      openDailyModal();
    }
  });
  $('modal-body').querySelectorAll('[data-q]').forEach((b) => {
    b.addEventListener('click', () => {
      const qid = b.dataset.q;
      const rew = Number(b.dataset.r);
      if (!s.daily.completedIds.includes(qid)) {
        audioManager.playSfx('prism');
        s.daily.completedIds.push(qid);
        s.coins += rew;
        saveStore.save();
        openDailyModal();
      }
    });
  });
}

// ============ PLAYLIST MUSICALE ♪ (15 Aventure Aléatoires + 3 Boss Aléatoires) ============
function openPlaylistModal() {
  const availCount = TRACK_CATALOG.filter((tr) => AVAILABLE_MUSIC_FILES.has(tr.file)).length;
  const stageAvail = STAGE_TRACKS.filter((tr) => AVAILABLE_MUSIC_FILES.has(tr.file)).length;
  const bossAvail = BOSS_TRACKS.filter((tr) => AVAILABLE_MUSIC_FILES.has(tr.file)).length;

  const renderTrackRow = (tr) => {
    const avail = AVAILABLE_MUSIC_FILES.has(tr.file);
    const active = audioManager.currentTrackId === tr.id;
    return `
      <div class="ornate-card playlist-item" style="opacity:${avail ? 1 : 0.68}">
        <div style="font-size:0.84rem;line-height:1.25"><strong>${tr.num}.</strong> ${t('track_' + tr.id)}</div>
        <button type="button" class="mini-pill-btn ${active ? 'active-skin' : ''}" data-track="${tr.id}" ${avail ? '' : 'disabled'}>
          ${active ? t('playing_now') : t('play')}
        </button>
      </div>
    `;
  };

  const shuffleBar = availCount > 0 ? `
    <div class="ornate-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <div style="font-size:0.82rem;opacity:0.94">${t('playlist_shuffle_info', { cur: availCount, max: 18 })}</div>
      <div style="display:flex;gap:6px">
        <button type="button" id="pl-rand-stage" class="mini-pill-btn" ${stageAvail > 0 ? '' : 'disabled'}>${t('playlist_rand_stage')}</button>
        <button type="button" id="pl-rand-boss" class="mini-pill-btn" ${bossAvail > 0 ? '' : 'disabled'}>${t('playlist_rand_boss')}</button>
      </div>
    </div>
  ` : '';

  const note = availCount === 0
    ? `<div class="ornate-card" style="font-size:0.82rem;text-align:center">${t('playlist_empty')}</div>`
    : '';

  const stageHeader = `<div class="text-3d-gold-sm" style="margin:6px 0 4px;text-align:center">${t('playlist_stages_hdr')}</div>`;
  const bossHeader = `<div class="text-3d-gold-sm" style="margin:10px 0 4px;text-align:center">${t('playlist_bosses_hdr')}</div>`;

  const body = `<div style="display:flex;flex-direction:column;gap:8px">${note
    + shuffleBar
    + stageHeader
    + STAGE_TRACKS.map(renderTrackRow).join('')
    + bossHeader
    + BOSS_TRACKS.map(renderTrackRow).join('')}</div>`;

  const footer = `<button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`;
  openModal('playlist', t('playlist_title'), body, footer);

  $('m-close').addEventListener('click', () => { audioManager.playSfx('click'); closeModal(); });
  $('pl-rand-stage')?.addEventListener('click', () => {
    audioManager.unlock();
    audioManager.playRandomStage({ forceNew: true, crossfadeMs: 450 });
    openPlaylistModal();
  });
  $('pl-rand-boss')?.addEventListener('click', () => {
    audioManager.unlock();
    audioManager.playRandomBoss({ forceNew: true, crossfadeMs: 450 });
    openPlaylistModal();
  });
  $('modal-body').querySelectorAll('[data-track]').forEach((b) => {
    b.addEventListener('click', () => {
      audioManager.unlock();
      audioManager.playTrackById(b.dataset.track);
      openPlaylistModal();
    });
  });
}

// ============ RÉGLAGES (31 LANGUES + VOLUMES SÉPARÉS + COMMANDES) ============
function openSettingsModal(returnToPause = false) {
  const st = saveStore.data.settings;
  const langOptions = SUPPORTED_LOCALES.map((loc) =>
    `<option value="${loc.code}" ${getLocale() === loc.code ? 'selected' : ''}>${loc.label}</option>`
  ).join('');

  const body = `
    <div class="ornate-card setting-row">
      <span>${t('music_vol')}</span>
      <input id="set-music" type="range" min="0" max="100" value="${Math.round(st.musicVol * 100)}" />
    </div>
    <div class="ornate-card setting-row">
      <span>${t('sfx_vol')}</span>
      <input id="set-sfx" type="range" min="0" max="100" value="${Math.round(st.sfxVol * 100)}" />
    </div>
    <div class="ornate-card setting-row">
      <span>${t('controls_mode')}</span>
      <select id="set-joy" class="setting-select">
        <option value="drag" ${st.joystickMode === 'drag' ? 'selected' : ''}>${t('mode_drag')}</option>
        <option value="joystick" ${st.joystickMode === 'joystick' ? 'selected' : ''}>${t('mode_joystick')}</option>
      </select>
    </div>
    <div class="ornate-card setting-row">
      <span>${t('auto_fire')}</span>
      <input id="set-autofire" type="checkbox" ${st.autoFire ? 'checked' : ''} style="width:22px;height:22px;accent-color:#f7c85c" />
    </div>
    <div class="ornate-card setting-row">
      <span>${t('language_label')}</span>
      <select id="set-lang" class="setting-select">${langOptions}</select>
    </div>
      <div style="text-align:center"><a href="confidentialite.html" target="_blank" rel="noopener noreferrer" class="text-3d-gold-sm" style="text-decoration:underline">${t('privacy_link')}</a></div>
  `;
  const footer = `<button type="button" id="m-close" class="btn-sculpt-blue btn-sm"><span class="text-3d-gold">${t('close')}</span></button>`;
  openModal('settings', t('settings_title'), body, footer);

  $('set-music').addEventListener('input', (e) => {
    st.musicVol = Number(e.target.value) / 100;
    audioManager.setMusicVolume(st.musicVol);
    saveStore.save();
  });
  $('set-sfx').addEventListener('input', (e) => {
    st.sfxVol = Number(e.target.value) / 100;
    audioManager.setSfxVolume(st.sfxVol);
    saveStore.save();
  });
  $('set-joy').addEventListener('change', (e) => {
    st.joystickMode = e.target.value;
    saveStore.save();
    updateTouchJoystickVisibility();
  });
  $('set-autofire').addEventListener('change', (e) => {
    st.autoFire = e.target.checked;
    engine.autoFire = st.autoFire;
    saveStore.save();
  });
  $('set-lang').addEventListener('change', (e) => {
    st.lang = e.target.value;
    setLocale(st.lang);
    saveStore.save();
    applyTranslations();
    openSettingsModal(returnToPause);
  });
  $('m-close').addEventListener('click', () => {
    audioManager.playSfx('click');
    if (returnToPause) openPauseModal();
    else closeModal();
  });
}

// ============ JOYSTICK TACTILE OPTIONNEL ============
function bindTouchJoystick() {
  const joy = $('touch-joystick');
  const knob = $('joy-knob');
  let activeId = null;
  const maxR = 32;

  const updateKnob = (clientX, clientY) => {
    const r = joy.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    engine.setJoystickVector(dx / maxR, dy / maxR, true);
  };

  joy.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    audioManager.unlock();
    activeId = e.pointerId;
    try { joy.setPointerCapture(e.pointerId); } catch {}
    updateKnob(e.clientX, e.clientY);
  });
  joy.addEventListener('pointermove', (e) => {
    if (activeId !== e.pointerId) return;
    e.stopPropagation();
    updateKnob(e.clientX, e.clientY);
  });
  const end = (e) => {
    if (activeId !== e.pointerId) return;
    activeId = null;
    knob.style.transform = 'translate(0px, 0px)';
    engine.setJoystickVector(0, 0, false);
  };
  joy.addEventListener('pointerup', end);
  joy.addEventListener('pointercancel', end);
}

// ============ CONNEXION DES BOUTONS ============
function bindButtons() {
  $('btn-home-play').addEventListener('click', () => {
    audioManager.playSfx('click');
    launchLevel(saveStore.data.highestUnlocked);
  });
  $('btn-home-map').addEventListener('click', () => { audioManager.playSfx('click'); showScreen('map'); });
  $('btn-home-hangar').addEventListener('click', () => { audioManager.playSfx('click'); openHangarModal(); });
  $('btn-home-gallery').addEventListener('click', () => { audioManager.playSfx('click'); openGalleryModal(); });
  $('btn-home-daily').addEventListener('click', () => { audioManager.playSfx('click'); openDailyModal(); });
  $('btn-home-settings').addEventListener('click', () => { audioManager.playSfx('click'); openSettingsModal(false); });
  $('btn-home-playlist').addEventListener('click', () => { audioManager.playSfx('click'); openPlaylistModal(); });
  $('btn-home-lives')?.addEventListener('click', () => { audioManager.playSfx('click'); openLivesModal(null); });

  $('btn-map-back').addEventListener('click', () => { audioManager.playSfx('click'); showScreen('home'); });
  $('btn-map-hangar').addEventListener('click', () => { audioManager.playSfx('click'); openHangarModal(); });
  $('btn-map-lives')?.addEventListener('click', () => { audioManager.playSfx('click'); openLivesModal(null); });
  $('btn-map-quick-play').addEventListener('click', () => { audioManager.playSfx('click'); launchLevel(saveStore.data.highestUnlocked); });

  $('btn-hud-pause').addEventListener('click', () => {
    audioManager.playSfx('click');
    engine.setPaused(true);
    openPauseModal();
  });
  $('btn-special').addEventListener('click', () => {
    audioManager.unlock();
    engine.triggerSpecial();
  });
}

// ============ API DE TEST QA SUR MESURE ============
window.__AERO_TEST__ = {
  engine,
  saveStore,
  audioManager,
  TRACK_CATALOG,
  STAGE_TRACKS,
  BOSS_TRACKS,
  AVAILABLE_MUSIC_FILES,
  pickRandomFromPool,
  LEVELS_100,
  WORLDS,
  BOSSES,
  PLANES,
  SUPPORTED_LOCALES,
  showScreen,
  launchLevel,
  openHangarModal,
  openGalleryModal,
  openDailyModal,
  openSettingsModal,
  openPlaylistModal,
  openWorldLevelsModal,
  openLivesModal,
  refreshLivesBadges,
  closeModal,
  setLocale: (code) => {
    setLocale(code);
    saveStore.data.settings.lang = code;
    saveStore.save();
    applyTranslations();
  },
  getState: () => ({
    screen: currentScreen,
    modal: activeModalType,
    lang: getLocale(),
    dir: document.documentElement.dir,
    engineState: engine.state,
    levelId: engine.level?.id,
    worldId: engine.world?.id,
    hp: engine.player.hp,
    playerX: engine.player.x,
    playerY: engine.player.y,
    score: engine.score,
    enemies: engine.enemies.length,
    boss: engine.boss ? { id: engine.boss.def.id, hp: engine.boss.hp, phase: engine.boss.phaseIdx + 1 } : null,
    prisms: engine.prisms.length,
    specialCharge: engine.player.specialCharge,
    coins: saveStore.data.coins,
    highestUnlocked: saveStore.data.highestUnlocked,
    lives: saveStore.getLivesStatus(),
  }),
};

// ============ DÉMARRAGE ============
function bindFirstGestureAudioUnlock() {
  const unlockOnce = () => {
    audioManager.unlock();
    window.removeEventListener('pointerdown', unlockOnce, true);
    window.removeEventListener('touchstart', unlockOnce, true);
    window.removeEventListener('keydown', unlockOnce, true);
  };
  window.addEventListener('pointerdown', unlockOnce, true);
  window.addEventListener('touchstart', unlockOnce, true);
  window.addEventListener('keydown', unlockOnce, true);
}

async function bootstrap() {
  setLocale(saveStore.data.settings.lang || 'auto');
  audioManager.setMusicVolume(saveStore.data.settings.musicVol);
  audioManager.setSfxVolume(saveStore.data.settings.sfxVol);
  bindFirstGestureAudioUnlock();
  audioManager.syncRuntimeManifest();
  bindButtons();
  bindTouchJoystick();
  applyTranslations();
  showScreen('home');
  preloadCoreSprites();
  setInterval(() => refreshLivesBadges(), 1000);
}

bootstrap();
