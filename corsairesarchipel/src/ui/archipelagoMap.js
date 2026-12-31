// Les Corsaires de l'Archipel — Carte Interactive de l'Archipel (5 îles par étape, tracé pointillé blanc, coche/sabres/cadenas)
// Fidèle au millimètre au haut de ref_3_port_carte_navire.webp (zéro texte dans les images, 100 % traduisible en 31 langues).

import { getAllMissions, ZONES } from '../levels/missionsData.js';
import { saveManager } from '../core/saveManager.js';
import { i18n } from '../i18n/translations.js';

// Coordonnées de 5 îles correspondant aux îles peintes sur bg_map_archipel.webp (x%, y%)
const PAGE_ANCHORS = [
  { x: 18, y: 54 },
  { x: 34, y: 31 },
  { x: 52, y: 53 },
  { x: 73, y: 31 },
  { x: 86, y: 57 }, // remonté (09/12) : ne touche plus la flèche « page suivante » quand la légende passe sur 2 lignes
];

const COMPACT_ANCHORS = [
  { x: 14, y: 52 },
  { x: 32, y: 24 },
  { x: 50, y: 52 },
  { x: 69, y: 24 },
  { x: 85, y: 48 },
];

export class ArchipelagoMapUI {
  constructor(containerEl, onSelectMission, onSelectZone) {
    this.container = containerEl;
    this.onSelectMission = onSelectMission;
    this.onSelectZone = onSelectZone;
    this.activeZoneId = 1;
    this.activePage = 0; // 0..3 (5 missions par page = 20 par zone)
  }

  syncToMission(missionId) {
    const id = Math.max(1, Number(missionId) || 1);
    const z = Math.min(5, Math.floor((id - 1) / 20) + 1);
    const idxInZone = (id - 1) % 20;
    this.activeZoneId = z;
    this.activePage = Math.floor(idxInZone / 5);
  }

  setZone(zoneId) {
    this.activeZoneId = zoneId;
    this.activePage = 0;
    this.render();
  }

  render() {
    if (!this.container) return;
    const allMissions = getAllMissions();
    const zoneMissions = allMissions.filter((m) => m.zoneId === this.activeZoneId);
    const maxPages = Math.max(1, Math.ceil(zoneMissions.length / 5));
    if (this.activePage >= maxPages) this.activePage = maxPages - 1;

    const slice = zoneMissions.slice(this.activePage * 5, this.activePage * 5 + 5);
    const highest = saveManager.data.highestUnlockedMission || 1;
    const selected = saveManager.data.selectedMission || 1;

    // Onglets des 5 Zones
    // Téléphone debout (09/12) : une seule rangée — la zone ouverte affiche son nom, les autres leur numéro
    // (sinon 3 rangées d'onglets écrasaient la carte à 112 px de haut).
    const narrowTabs = typeof window !== 'undefined' && window.innerWidth < 600 && window.innerHeight > window.innerWidth;
    const zoneTabsHtml = ZONES.map((z) => {
      const unlocked = highest >= (z.id - 1) * 20 + 1 || z.id === 1;
      const isActive = z.id === this.activeZoneId;
      const cls = `zone-tab ${isActive ? 'active' : ''} ${unlocked ? '' : 'locked'} ${narrowTabs && !isActive ? 'zone-tab-num' : ''}`;
      const name = i18n.t(z.key);
      const attr = `${z.id}. ${name}`.replace(/"/g, '&quot;');
      const label = narrowTabs && !isActive ? `${z.id}` : `${z.id}. ${name}`;
      return `<button type="button" class="${cls}" data-zone="${z.id}" aria-label="${attr}" title="${attr}">${label}</button>`;
    }).join('');

    const isCompact = typeof window !== 'undefined' && (window.innerWidth < 900 || window.innerHeight < 520);
    const anchors = isCompact ? COMPACT_ANCHORS : PAGE_ANCHORS;

    // Tracé pointillé SVG entre les îles affichées
    let pathD = '';
    if (slice.length > 1) {
      const pts = slice.map((_, idx) => anchors[idx]);
      pathD = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const cx = (pts[i - 1].x + pts[i].x) * 0.5;
        const cy = (pts[i - 1].y + pts[i].y) * 0.5 + (i % 2 === 0 ? 7 : -7);
        pathD += ` Q ${cx} ${cy} ${pts[i].x} ${pts[i].y}`;
      }
    }

    const nodesHtml = slice.map((m, idx) => {
      const pos = anchors[idx] || anchors[0];
      const stars = saveManager.data.missionStars[String(m.id)] || 0;
      const isDone = stars > 0;
      const isUnlocked = m.id <= highest;
      const isSelected = m.id === selected;
      const stateClass = isDone ? 'done' : isUnlocked ? 'current' : 'locked';
      const icoSrc = isDone
        ? 'assets/ui/ico_check_emerald.webp'
        : isUnlocked
          ? 'assets/ui/ico_swords_gold.webp'
          : 'assets/ui/ico_lock_brass.webp';

      const starsHtml = isDone
        ? `<div class="node-stars">${[1, 2, 3].map((s) => `<img src="assets/ui/${s <= stars ? 'ico_star_on' : 'ico_star_off'}.webp" alt="" />`).join('')}</div>`
        : '';

      const labelText = isCompact
        ? `#${m.id}`
        : i18n.lang === 'fr-FR'
          ? `${m.id}. ${m.nameFr}`
          : `${i18n.t('mission_short')} ${m.id}`;
      return `
        <button type="button"
          class="map-node ${stateClass} ${isSelected ? 'selected' : ''}"
          style="left:${pos.x}%; top:${pos.y}%"
          data-mission="${m.id}"
          ${isUnlocked ? '' : 'disabled'}
        >
          <span class="node-medallion">
            <img src="${icoSrc}" alt="" draggable="false" />
          </span>
          <span class="node-label">${labelText}</span>
          ${starsHtml}
        </button>
      `;
    }).join('');

    const pageControls = maxPages > 1
      ? `<div class="map-pager">
           <button type="button" class="pager-btn" id="btn-map-prev" ${this.activePage <= 0 ? 'disabled' : ''}>◀</button>
           <span class="pager-ind">${this.activePage * 5 + 1}–${Math.min((this.activePage + 1) * 5, zoneMissions.length)}</span>
           <button type="button" class="pager-btn" id="btn-map-next" ${this.activePage >= maxPages - 1 ? 'disabled' : ''}>▶</button>
         </div>`
      : '';

    this.container.innerHTML = `
      <div class="zone-tabs-bar">${zoneTabsHtml}</div>
      <div class="map-canvas-area">
        <svg class="map-route-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          ${pathD ? `<path d="${pathD}" class="route-dash" />` : ''}
        </svg>
        <div class="map-legend">
          <div class="leg-row"><img src="assets/ui/ico_check_emerald.webp" alt="" /><span>${i18n.t('legend_done')}</span></div>
          <div class="leg-row"><img src="assets/ui/ico_swords_gold.webp" alt="" /><span>${i18n.t('legend_curr')}</span></div>
          <div class="leg-row"><img src="assets/ui/ico_lock_brass.webp" alt="" /><span>${i18n.t('legend_lock')}</span></div>
        </div>
        ${nodesHtml}
        ${pageControls}
      </div>
    `;

    this.container.querySelectorAll('.zone-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const zId = Number(btn.dataset.zone);
        this.setZone(zId);
        if (this.onSelectZone) this.onSelectZone(zId);
      });
    });

    this.container.querySelectorAll('.map-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mId = Number(btn.dataset.mission);
        if (this.onSelectMission) this.onSelectMission(mId);
      });
    });

    const prev = this.container.querySelector('#btn-map-prev');
    const next = this.container.querySelector('#btn-map-next');
    if (prev) prev.addEventListener('click', () => { this.activePage = Math.max(0, this.activePage - 1); this.render(); });
    if (next) next.addEventListener('click', () => { this.activePage = Math.min(maxPages - 1, this.activePage + 1); this.render(); });
  }
}
