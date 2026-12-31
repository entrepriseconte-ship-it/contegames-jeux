// Les Colonnes d'Olympe — Carte Grecque HD Interactive des 7 Régions & 100 Niveaux (V2 AAA)
// Fidèle à la Référence 3 (ref3_carte_grecque.webp) :
//  - Carte HD 780x2676 rendue à son ratio natif exact (1:1 RASOIR à DPR 2, ZÉRO étirement flou !)
//  - 100 nœuds recalés au pixel près sur la VRAIE route de pierre pavée mesurée sur la carte (jamais sur la mer ni le bateau)
//  - Échantillonnage uniforme par longueur d'arc dans chaque région → 0 chevauchement pastilles/cadenas

import { REGIONS } from '../core/constants.js';
import { LEVELS_100 } from '../levels/levels100.js';
import { ICONS } from './icons.js';

const MAP_ASPECT_H_OVER_W = 2676 / 780; // Ratio natif exact de assets/map/map_greece_campaign.webp

/**
 * Points de contrôle mesurés au pixel près sur map_greece_campaign.webp (xPct 0..100, yPct 0..100)
 * correspondant exactement au centre de la route pavée de chaque région !
 */
const REGION_ROAD_POLYLINES = {
  // 1. Côte aux Oliviers (niv 1..15) — route côtière contournant la crique & le bateau vers le pont
  1: [
    [46, 97.6], [40, 95.4], [30, 93.1], [19, 90.8], [12.5, 88.4],
    [11.5, 85.8], [17.5, 83.4], [28, 81.4], [41, 79.8], [54, 78.4]
  ],
  // 2. Forêt Arcadienne (niv 16..30) — grand lacet vert à droite puis retour au-dessus du bois
  2: [
    [59, 77.7], [73, 75.8], [86, 73.9], [90.5, 71.8], [85, 69.8],
    [71, 68.4], [54, 67.2], [44, 66.5]
  ],
  // 3. Mont Parnasse (niv 31..44) — lacets alpins aérés (zéro chevauchement 41-42 + sortie douce vers 45)
  3: [
    [35.5, 65.8], [21.5, 64.7], [18.5, 63.0], [32.0, 61.5], [53.5, 60.2],
    [65.0, 58.6], [56.5, 57.0], [41.5, 55.5], [47.5, 53.6], [46.5, 51.4]
  ],
  // 4. Ruines de l'Oracle (niv 45..58) — route contournant le sanctuaire circulaire violet
  4: [
    [48.5, 49.0], [60, 46.2], [70, 43.2], [73.5, 40.4], [69, 37.9],
    [57, 36.2], [44, 34.8], [36.5, 33.1]
  ],
  // 5. Îles Égéennes (niv 59..72) — traversée du viaduc blanc vers le village cycladique
  5: [
    [39, 31.4], [49, 30.3], [61, 29.5], [73, 28.7], [82, 27.6],
    [80, 25.8], [72, 23.6]
  ],
  // 6. Portes d'Hadès (niv 73..86) — chaussée volcanique surplombant la lave et le portail ardent
  6: [
    [58, 20.4], [69, 19.2], [80, 17.6], [84, 15.8], [75, 14.3],
    [60, 13.2], [45, 11.9]
  ],
  // 7. Sommet de l'Olympe (niv 87..100) — ascension finale sur l'aqueduc céleste jusqu'au Temple de Zeus
  7: [
    [35.5, 10.4], [38, 8.9], [49, 7.9], [60.5, 6.9], [58, 5.8], [52.5, 5.1]
  ]
};

/**
 * Emplacements vérifiés et 100 % dégagés des 7 plaques de régions (jamais sur le chemin ni les pastilles !).
 */
const REGION_PLAQUE_POS = {
  1: { side: 'badge-right', yPct: 83.2 }, // Au-dessus du temple en construction, à droite du bateau
  2: { side: 'badge-left',  yPct: 72.0 }, // Dans la forêt arcadienne à gauche, loin du lacet droit
  3: { side: 'badge-right', yPct: 63.0 }, // Sous le temple du Parnasse à droite
  4: { side: 'badge-left',  yPct: 43.0 }, // Sur le sanctuaire de l'Oracle à gauche, loin de la route droite
  5: { side: 'badge-left',  yPct: 27.2 }, // Au-dessus des toits cycladiques à gauche du pont
  6: { side: 'badge-left',  yPct: 16.5 }, // Près du portail ardent d'Hadès à gauche, loin de la route droite
  7: { side: 'badge-left',  yPct: 5.8 }   // Dans les nuages dorés à gauche du Temple de Zeus
};

/**
 * Échantillonne `count` points uniformément espacés en longueur d'arc le long d'une polyligne [xPct, yPct].
 */
function samplePolylineUniform(poly, count, aspectHOverW) {
  if (count <= 1) return [{ xPct: poly[0][0], yPct: poly[0][1] }];
  const segLens = [];
  let total = 0;
  for (let i = 0; i < poly.length - 1; i++) {
    const dx = poly[i + 1][0] - poly[i][0];
    const dy = (poly[i + 1][1] - poly[i][1]) * aspectHOverW;
    const len = Math.hypot(dx, dy);
    segLens.push(len);
    total += len;
  }

  const out = [];
  for (let k = 0; k < count; k++) {
    const target = (k / (count - 1)) * total;
    let acc = 0;
    let placed = false;
    for (let i = 0; i < segLens.length; i++) {
      const seg = segLens[i];
      if (acc + seg >= target || i === segLens.length - 1) {
        const localT = seg > 0 ? Math.max(0, Math.min(1, (target - acc) / seg)) : 0;
        const xPct = poly[i][0] + (poly[i + 1][0] - poly[i][0]) * localT;
        const yPct = poly[i][1] + (poly[i + 1][1] - poly[i][1]) * localT;
        out.push({ xPct, yPct });
        placed = true;
        break;
      }
      acc += seg;
    }
    if (!placed) out.push({ xPct: poly[poly.length - 1][0], yPct: poly[poly.length - 1][1] });
  }
  return out;
}

function buildAllNodeCoords() {
  const byLevel = new Map();
  for (const reg of REGIONS) {
    const poly = REGION_ROAD_POLYLINES[reg.id];
    const count = reg.endLevel - reg.startLevel + 1;
    const pts = samplePolylineUniform(poly, count, MAP_ASPECT_H_OVER_W);
    for (let i = 0; i < count; i++) {
      byLevel.set(reg.startLevel + i, pts[i]);
    }
  }
  return LEVELS_100.map((lvl) => ({
    lvl,
    ...byLevel.get(lvl.id)
  }));
}

export function renderCampaignMap(container, { save, i18n, onSelectLevel, onBack }) {
  const highest = save.data.highestUnlocked || 1;
  const currentLvl = Math.min(highest, save.data.currentLevel || highest);
  const currentRegion = REGIONS.find((r) => currentLvl >= r.startLevel && currentLvl <= r.endLevel) || REGIONS[0];

  const coords = buildAllNodeCoords();

  // Calcule la hauteur proportionnelle exacte de la carte (1:1 avec l'image HD 780x2676, zéro déformation !)
  const pathD = coords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.xPct.toFixed(2)} ${pt.yPct.toFixed(3)}`)
    .join(' ');

  const unlockedPts = coords.filter((pt) => pt.lvl.id <= highest);
  const unlockedPathD = unlockedPts
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.xPct.toFixed(2)} ${pt.yPct.toFixed(3)}`)
    .join(' ');

  const getLevelTitleShort = (lvl) => {
    if (lvl.isDivineTrial) {
      const reg = REGIONS.find((r) => r.id === lvl.regionId);
      if (reg && reg.trialKey) return i18n.t(reg.trialKey);
    }
    return i18n.t('level_n_title', { n: lvl.id });
  };

  container.innerHTML = `
    <div class="map-shell">
      <header class="map-header">
        <button class="marble-icon-btn map-back-btn" id="btn-map-back" aria-label="${i18n.t('back')}">
          ${ICONS.left}
        </button>
        <div class="map-header-crest">
          <img class="god-bust bust-left" src="assets/ui/athena_medallion.webp" alt="Athena" />
          <div class="map-title-block">
            <div class="sculpted-logo-mini">
              <span class="laurel-svg">${ICONS.laurelLeft}</span>
              <span>${i18n.t('game_title')}</span>
              <span class="laurel-svg">${ICONS.laurelRight}</span>
            </div>
            <div class="map-sub-bar">
              ${i18n.t('region_progress', { region: currentRegion.id, level: currentLvl })}
            </div>
          </div>
          <img class="god-bust bust-right" src="assets/ui/zeus_medallion.webp" alt="Zeus" />
        </div>
      </header>

      <div class="map-main-layout">
        <div class="map-viewport" id="map-scroll-viewport">
          <div class="map-canvas-wrap" id="map-canvas-wrap">
            <img class="map-bg-art" src="assets/map/map_greece_campaign.webp" alt="" draggable="false" />
            <div class="map-pillar map-pillar-left" aria-hidden="true"></div>
            <div class="map-pillar map-pillar-right" aria-hidden="true"></div>

            <svg class="map-trail-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="${pathD}" class="trail-base" />
              <path d="${unlockedPathD}" class="trail-gold" />
            </svg>

            ${REGIONS.map((reg) => {
              const pInfo = REGION_PLAQUE_POS[reg.id];
              const unlocked = highest >= reg.startLevel;
              return `
                <div class="region-plaque ${pInfo.side} ${unlocked ? 'is-unlocked' : 'is-locked'}" style="top:${pInfo.yPct}%;">
                  <span class="region-num-medal">${reg.id}</span>
                  <div class="region-plaque-text">
                    <div class="region-plaque-name">${i18n.t(`r${reg.id}_name`)}</div>
                    <div class="region-plaque-range">${i18n.t('level_range', { start: reg.startLevel, end: reg.endLevel })}</div>
                  </div>
                </div>
              `;
            }).join('')}

            ${coords.map(({ lvl, xPct, yPct }) => {
              const stars = save.data.stars[lvl.id] || 0;
              const isDone = stars > 0;
              const isCurrent = lvl.id === currentLvl;
              const isUnlocked = lvl.id <= highest;
              const cls = [
                'map-node',
                isDone ? 'node-done' : '',
                isCurrent ? 'node-current' : '',
                !isUnlocked ? 'node-locked' : '',
                lvl.isDivineTrial ? 'node-trial' : ''
              ].filter(Boolean).join(' ');

              return `
                <button
                  class="${cls}"
                  data-level-id="${lvl.id}"
                  style="left:${xPct.toFixed(2)}%; top:${yPct.toFixed(3)}%;"
                  ${!isUnlocked ? 'disabled' : ''}
                  title="${lvl.id}. ${getLevelTitleShort(lvl)}"
                >
                  <span class="node-num">${lvl.id}</span>
                  ${isDone ? `<span class="node-badge-ok">${ICONS.check}</span>` : ''}
                  ${!isUnlocked ? `<span class="node-badge-lock">${ICONS.lock}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <aside class="map-pc-sidebar">
          <div class="ornate-panel ornate-panel-lapis pc-panel-card">
            <div class="panel-slice-top" aria-hidden="true"></div>
            <div class="panel-slice-mid pc-panel-body">
              <div class="pc-panel-title">${i18n.t(`r${currentRegion.id}_name`)}</div>
              <div class="pc-panel-sub">${i18n.t('region_progress', { region: currentRegion.id, level: currentLvl })}</div>
              <div class="map-legend map-legend-pc">
                <span class="legend-item"><i class="leg-dot leg-done">${ICONS.check}</i> ${i18n.t('legend_done')}</span>
                <span class="legend-item"><i class="leg-dot leg-cur"></i> ${i18n.t('legend_current')}</span>
                <span class="legend-item"><i class="leg-dot leg-lock">${ICONS.lock}</i> ${i18n.t('legend_locked')}</span>
              </div>
              <button class="hero-cta-btn sl-btn sl-lapis map-resume-btn" id="btn-map-resume-pc">
                <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
                <span class="sl-content"><span>${i18n.t('continue_building')}</span></span>
              </button>
            </div>
            <div class="panel-slice-bot" aria-hidden="true"></div>
          </div>
        </aside>
      </div>

      <footer class="map-footer">
        <div class="map-legend">
          <span class="legend-item"><i class="leg-dot leg-done">${ICONS.check}</i> ${i18n.t('legend_done')}</span>
          <span class="legend-item"><i class="leg-dot leg-cur"></i> ${i18n.t('legend_current')}</span>
          <span class="legend-item"><i class="leg-dot leg-lock">${ICONS.lock}</i> ${i18n.t('legend_locked')}</span>
        </div>
        <button class="hero-cta-btn sl-btn sl-lapis map-resume-btn" id="btn-map-resume">
          <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
          <span class="sl-content"><span>${i18n.t('continue_building')}</span></span>
        </button>
      </footer>
    </div>
  `;

  container.querySelector('#btn-map-back')?.addEventListener('click', () => onBack());
  container.querySelector('#btn-map-resume')?.addEventListener('click', () => onSelectLevel(currentLvl));
  container.querySelector('#btn-map-resume-pc')?.addEventListener('click', () => onSelectLevel(currentLvl));

  container.querySelectorAll('.map-node[data-level-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-level-id'));
      if (id <= highest) onSelectLevel(id);
    });
  });

  // Calcule la hauteur exacte proportionnelle 1:1 (ratio 2676/780) pour zéro étirement flou + centre sur le niveau actuel
  const viewport = container.querySelector('#map-scroll-viewport');
  const wrap = container.querySelector('#map-canvas-wrap');
  const curCoord = coords.find((c) => c.lvl.id === currentLvl);

  const syncMapAspect = () => {
    if (!viewport || !wrap) return;
    const vw = Math.max(320, wrap.clientWidth || viewport.clientWidth);
    // Ratio natif 2676/780 = 3.4307 → ~1338px sur mobile 390px, ~1800px sur PC 520px (ULTRA NET à DPR 2 !)
    const exactH = Math.round(vw * MAP_ASPECT_H_OVER_W);
    wrap.style.height = `${exactH}px`;
    if (curCoord) {
      const nodeY = (curCoord.yPct / 100) * exactH;
      const targetScroll = Math.max(0, nodeY - viewport.clientHeight * 0.62);
      viewport.scrollTop = targetScroll;
    }
  };

  requestAnimationFrame(syncMapAspect);
}
