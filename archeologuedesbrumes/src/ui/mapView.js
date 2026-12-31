// L’Archéologue des Brumes — Carte Interactive Continue des 10 Chapitres & 100 Sites (fidèle ref4)
// CONTE GAMES STUDIO — 0 chevauchement, 10 plaques de chapitres, 10 médaillons actifs sur la route + tiroir 10 sites

import { CHAPTERS } from '../core/constants.js';
import { LEVELS_100 } from '../data/levels100.js';
import { ICONS } from './icons.js';

/**
 * Segments exacts mesurés le long du chemin de pierre sinueux de map_expedition_10ch.webp
 * (xPct 0..100, yPct 0..100 du bas vers le sommet).
 */
const CHAPTER_ROAD_SEGMENTS = {
  1:  [[14, 96.8], [28, 93.2], [44, 90.4], [62, 88.8], [71, 86.2]],
  2:  [[68, 83.8], [52, 81.2], [41, 78.2], [47, 75.0], [60, 72.4]],
  3:  [[63, 70.0], [50, 67.4], [41, 64.5], [47, 61.5], [64, 58.6]],
  4:  [[67, 56.2], [58, 53.4], [47, 50.6], [42, 47.6], [46, 44.8]],
  5:  [[49, 43.2], [60, 41.2], [69, 39.2], [66, 37.2], [56, 35.6]],
  6:  [[53, 34.0], [43, 31.8], [38, 29.5], [41, 27.2], [49, 25.0]],
  7:  [[52, 24.0], [59, 22.8], [66, 21.6], [62, 20.4], [54, 19.4]],
  8:  [[50, 18.6], [46, 17.2], [48, 15.8], [53, 14.6], [58, 13.5]],
  9:  [[59, 12.8], [64, 11.8], [67, 10.6], [65, 9.4], [62, 8.2]],
  10: [[64, 7.6],  [68, 6.4],  [72, 5.2],  [76, 4.2], [79, 3.2]]
};

// Emplacements dégagés des 10 plaques de chapitres (jamais sur le chemin central !)
const CHAPTER_PLAQUE_POS = {
  1:  { side: 'badge-left',  xPct: 5,  yPct: 87.5 },
  2:  { side: 'badge-left',  xPct: 4,  yPct: 74.5 },
  3:  { side: 'badge-right', xPct: 68, yPct: 67.0 },
  4:  { side: 'badge-left',  xPct: 4,  yPct: 54.0 },
  5:  { side: 'badge-right', xPct: 68, yPct: 44.5 },
  6:  { side: 'badge-left',  xPct: 4,  yPct: 33.5 },
  7:  { side: 'badge-right', xPct: 68, yPct: 26.5 },
  8:  { side: 'badge-left',  xPct: 5,  yPct: 16.5 },
  9:  { side: 'badge-right', xPct: 68, yPct: 15.5 },
  10: { side: 'badge-left',  xPct: 6,  yPct: 4.5  }
};

function sampleSegment(poly, count) {
  if (count <= 1) return [{ xPct: poly[0][0], yPct: poly[0][1] }];
  const segLens = [];
  let total = 0;
  for (let i = 0; i < poly.length - 1; i++) {
    const dx = poly[i + 1][0] - poly[i][0];
    const dy = (poly[i + 1][1] - poly[i][1]) * 1.79;
    const len = Math.hypot(dx, dy);
    segLens.push(len);
    total += len;
  }
  const pts = [];
  for (let k = 0; k < count; k++) {
    const target = (k / (count - 1)) * total;
    let acc = 0;
    let added = false;
    for (let i = 0; i < segLens.length; i++) {
      const seg = segLens[i];
      if (acc + seg >= target || i === segLens.length - 1) {
        const t = seg > 0 ? Math.max(0, Math.min(1, (target - acc) / seg)) : 0;
        pts.push({
          xPct: poly[i][0] + (poly[i + 1][0] - poly[i][0]) * t,
          yPct: poly[i][1] + (poly[i + 1][1] - poly[i][1]) * t
        });
        added = true;
        break;
      }
      acc += seg;
    }
    if (!added) pts.push({ xPct: poly[poly.length - 1][0], yPct: poly[poly.length - 1][1] });
  }
  return pts;
}

/**
 * Zéro chevauchement sur la carte (finition du 08/12/2026) :
 *  - en haut de la carte le chemin peint est court : les 10 médaillons d'un chapitre s'empilaient les uns sur
 *    les autres ; on ne garde que ceux qui ne se recouvrent pas (toujours le niveau en cours, le premier et
 *    le dernier). Les 10 niveaux restent tous dans le tiroir du bas, c'est lui qui sert à choisir un niveau.
 *  - si le grand médaillon doré du niveau en cours touche une plaque de chapitre, la plaque s'écarte.
 */
function tidyMapOverlaps(container) {
  const wrap = container.querySelector('.map-canvas-wrap');
  if (!wrap) return;
  const nodes = [...wrap.querySelectorAll('.map-node')];
  if (!nodes.length) return;
  const hit = (a, b, m) => a.left < b.right - m && a.right > b.left + m && a.top < b.bottom - m && a.bottom > b.top + m;
  const cur = nodes.find((n) => n.classList.contains('node-current')) || null;
  const order = [cur, nodes[0], nodes[nodes.length - 1], ...nodes].filter(Boolean);
  const kept = [];
  const seen = new Set();
  for (const n of order) {
    if (seen.has(n)) continue;
    seen.add(n);
    const r = n.getBoundingClientRect();
    if (r.width === 0) continue;
    const tol = Math.min(r.width, r.height) * 0.12; // deux médaillons peuvent se frôler, pas se recouvrir
    if (kept.some((k) => hit(r, k, tol))) n.style.display = 'none';
    else kept.push(r);
  }
  if (cur) {
    const c = cur.getBoundingClientRect();
    const pad = c.width * 0.06; // marge pour le battement du médaillon
    const box = { left: c.left - pad, right: c.right + pad, top: c.top - pad, bottom: c.bottom + pad };
    for (const p of wrap.querySelectorAll('.chapter-map-plaque')) {
      const r = p.getBoundingClientRect();
      if (!hit(r, box, 0)) continue;
      const above = (r.top + r.height / 2) < (c.top + c.height / 2);
      const shift = above ? -(r.bottom - box.top + 4) : (box.bottom - r.top + 4);
      p.style.marginTop = `${Math.round(shift)}px`;
    }
  }
}

export function renderCampaignMap(container, {
  save,
  i18n,
  selectedChapterId = null,
  onSelectChapter,
  onSelectLevel,
  onOpenSettings,
  onOpenHelp,
  onOpenCollection,
  onBackHome
}) {
  const highest = save.data.highestUnlocked || 1;
  const currentLvl = Math.min(highest, save.data.currentLevel || highest);
  const activeCh = CHAPTERS.find((c) => currentLvl >= c.startLevel && currentLvl <= c.endLevel) || CHAPTERS[0];
  const selChId = selectedChapterId || activeCh.id;
  const selCh = CHAPTERS.find((c) => c.id === selChId) || activeCh;

  // Coordonnées de la route complète pour le ruban SVG
  const allPts = [];
  for (const ch of CHAPTERS) {
    const poly = CHAPTER_ROAD_SEGMENTS[ch.id];
    const segPts = sampleSegment(poly, 10);
    for (let i = 0; i < 10; i++) {
      allPts.push({ lvlId: ch.startLevel + i, chId: ch.id, ...segPts[i] });
    }
  }
  const pathAllD = allPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.xPct.toFixed(2)} ${p.yPct.toFixed(2)}`).join(' ');
  const unlockedPts = allPts.filter((p) => p.lvlId <= highest);
  const pathGoldD = unlockedPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.xPct.toFixed(2)} ${p.yPct.toFixed(2)}`).join(' ');

  // 10 pastilles détaillées pour le chapitre sélectionné (espacement ample et zéro chevauchement !)
  const chapterNodes = allPts.filter((p) => p.chId === selCh.id);
  const chapterLevels = LEVELS_100.filter((l) => l.chapterId === selCh.id);
  const pct = Math.max(1, Math.min(100, Math.round((save.getCompletedLevelsCount() / 100) * 100)));
  const hasUnseen = (save.data.unseenRelics || []).length > 0;

  container.innerHTML = `
    <div class="map-shell">
      <header class="map-header">
        <button class="sq-icon-btn" id="btn-map-settings" aria-label="${i18n.t('settings')}">${ICONS.settings}</button>
        <div class="map-title-cartouche">
          <div class="sl-btn sl-stone map-title-plate">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content"><span class="map-screen-title gold-relief-text">${i18n.t('map_title')}</span></span>
          </div>
          <div class="sl-btn sl-ribbon map-progress-pill">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content">
              <span class="map-prog-txt">${i18n.t('level_ratio', { cur: currentLvl, max: 100 })}</span>
              <span class="map-prog-track"><span class="map-prog-fill" style="width:${pct}%"></span></span>
            </span>
          </div>
        </div>
        <button class="sq-icon-btn" id="btn-map-help" aria-label="${i18n.t('help')}">${ICONS.help}</button>
      </header>

      <div class="map-body-layout">
        <div class="map-viewport" id="map-scroll-viewport">
          <div class="map-canvas-wrap">
            <img class="map-bg-art" src="assets/map/map_expedition_10ch.webp" alt="" draggable="false" />
            <svg class="map-trail-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="${pathAllD}" class="trail-base" />
              <path d="${pathGoldD}" class="trail-gold" />
            </svg>

            ${CHAPTERS.map((ch) => {
              const pos = CHAPTER_PLAQUE_POS[ch.id];
              const unlocked = highest >= ch.startLevel;
              const doneInCh = LEVELS_100.filter((l) => l.chapterId === ch.id && (save.data.stars[l.id] || 0) > 0).length;
              const isSel = ch.id === selCh.id;
              return `
                <button class="sl-btn sl-ribbon chapter-map-plaque ${pos.side} ${isSel ? 'is-selected' : ''} ${unlocked ? 'is-unlocked' : 'is-locked'}"
                  data-chapter-id="${ch.id}"
                  style="top:${pos.yPct}%; ${pos.side === 'badge-left' ? `left:${pos.xPct}%;` : `right:${100 - pos.xPct - 28}%;`}">
                  <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
                  <span class="sl-content">
                    <span class="ch-num-badge">${ch.id}</span>
                    <span class="ch-meta">
                      <span class="ch-name">${i18n.t(ch.key)}</span>
                      <span class="ch-count">${doneInCh}/10 ${unlocked ? '' : ICONS.lock}</span>
                    </span>
                  </span>
                </button>
              `;
            }).join('')}

            ${chapterNodes.map((pt) => {
              const lvlId = pt.lvlId;
              const stars = save.data.stars[lvlId] || 0;
              const isDone = stars > 0;
              const isCurrent = lvlId === currentLvl;
              const isUnlocked = lvlId <= highest;
              const cls = [
                'map-node',
                isDone ? 'node-done' : '',
                isCurrent ? 'node-current' : '',
                !isUnlocked ? 'node-locked' : '',
                lvlId === 100 ? 'node-summit' : ''
              ].filter(Boolean).join(' ');
              return `
                <button class="${cls}" data-level-id="${lvlId}" style="left:${pt.xPct.toFixed(2)}%; top:${pt.yPct.toFixed(2)}%;" ${!isUnlocked ? 'disabled' : ''}>
                  <span class="node-num">${lvlId}</span>
                  ${isDone ? `<span class="node-badge-ok">${ICONS.check}</span>` : ''}
                  ${!isUnlocked ? `<span class="node-badge-lock">${ICONS.lock}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <aside class="map-drawer-panel">
          <div class="map-drawer-card">
            <div class="drawer-header-row">
              <button class="ch-tab-pill" data-chapter-tab="${Math.max(1, selCh.id - 1)}" aria-label="${i18n.t('chapter_label', { n: Math.max(1, selCh.id - 1) })}" ${selCh.id <= 1 ? 'disabled' : ''}>${ICONS.back}</button>
              <div class="drawer-ch-title gold-relief-text">${i18n.t('chapter_label', { n: selCh.id })} · ${i18n.t(selCh.key)}</div>
              <button class="ch-tab-pill ch-tab-next" data-chapter-tab="${Math.min(CHAPTERS.length, selCh.id + 1)}" aria-label="${i18n.t('chapter_label', { n: Math.min(CHAPTERS.length, selCh.id + 1) })}" ${selCh.id >= CHAPTERS.length ? 'disabled' : ''}>${ICONS.back}</button>
            </div>
            <div class="drawer-sites-grid">
              ${chapterLevels.map((lvl) => {
                const stars = save.data.stars[lvl.id] || 0;
                const unlocked = lvl.id <= highest;
                const isCur = lvl.id === currentLvl;
                return `
                  <button class="site-tile-btn ${isCur ? 'is-current' : ''} ${stars > 0 ? 'is-done' : ''} ${!unlocked ? 'is-locked' : ''}"
                    data-site-id="${lvl.id}" ${!unlocked ? 'disabled' : ''}>
                    <span class="site-num">${lvl.id}</span>
                    <span class="site-stars">
                      ${unlocked
                        ? [1, 2, 3].map((s) => `<span class="mini-star ${s <= stars ? 'lit' : ''}">★</span>`).join('')
                        : ICONS.lock}
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </aside>
      </div>

      <footer class="map-footer">
        <button class="sl-btn sl-stone map-foot-btn" id="btn-map-home">
          <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
          <span class="sl-content">${ICONS.home}<span>${i18n.t('home')}</span></span>
        </button>
        <button class="sl-btn sl-jade map-foot-resume" id="btn-map-resume">
          <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
          <span class="sl-content">${ICONS.play}<span class="gold-relief-text">${i18n.t('resume_btn')}</span></span>
        </button>
        <button class="sl-btn sl-stone map-foot-btn" id="btn-map-collection">
          <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
          <span class="sl-content">${ICONS.collection}<span>${i18n.t('collection')}</span>${hasUnseen ? '<span class="notif-dot"></span>' : ''}</span>
        </button>
      </footer>
    </div>
  `;

  // Centrer le scroll sur le chapitre sélectionné
  requestAnimationFrame(() => {
    const vp = container.querySelector('#map-scroll-viewport');
    const targetNode = container.querySelector('.chapter-map-plaque.is-selected');
    if (vp && targetNode) {
      const wrapH = vp.scrollHeight;
      const posPct = parseFloat(targetNode.style.top || '85') / 100;
      vp.scrollTop = Math.max(0, wrapH * posPct - vp.clientHeight * 0.45);
    }
    tidyMapOverlaps(container);
  });

  container.querySelector('#btn-map-settings')?.addEventListener('click', onOpenSettings);
  container.querySelector('#btn-map-help')?.addEventListener('click', onOpenHelp);
  container.querySelector('#btn-map-home')?.addEventListener('click', onBackHome);
  container.querySelector('#btn-map-collection')?.addEventListener('click', onOpenCollection);
  container.querySelector('#btn-map-resume')?.addEventListener('click', () => onSelectLevel(currentLvl));

  container.querySelectorAll('[data-chapter-id]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectChapter(Number(btn.dataset.chapterId)));
  });
  container.querySelectorAll('[data-chapter-tab]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectChapter(Number(btn.dataset.chapterTab)));
  });
  container.querySelectorAll('[data-level-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) onSelectLevel(Number(btn.dataset.levelId));
    });
  });
  container.querySelectorAll('[data-site-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) onSelectLevel(Number(btn.dataset.siteId));
    });
  });
}
