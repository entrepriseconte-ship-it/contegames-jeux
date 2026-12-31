// L’Archéologue des Brumes — « Zéro texte coupé » dans les 31 langues (finition Fable 5.2)
// Après chaque affichage, tout texte qui dépasserait de son bouton, de sa plaque ou du cartouche
// du titre est réduit pas à pas jusqu'à tenir entièrement (allemand, russe, arabe…).

const MIN_RATIO = 0.56;

function unitPx() {
  const fs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return fs / 16;
}

function overflows(box, content) {
  if (content.scrollWidth > content.clientWidth + 1) return true;
  const b = box.getBoundingClientRect();
  const c = content.getBoundingClientRect();
  if (c.height > b.height + 1 || c.width > b.width + 1) return true;
  // Chaque morceau de texte doit rester dans la zone utile du bouton
  // (les extrémités sculptées d'un bouton sont réservées aux ornements : 18 % de sa hauteur de chaque côté)
  const cap = box.classList?.contains('sl-btn') ? b.height * 0.18 : 0;
  const minL = Math.max(c.left, b.left + cap) - 0.5;
  const maxR = Math.min(c.right, b.right - cap) + 0.5;
  for (const child of content.children) {
    const r = child.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    if (child.classList.contains('notif-dot')) continue; // pastille posée dans le coin, hors texte
    if (r.left < minL || r.right > maxR || r.top < b.top - 0.5 || r.bottom > b.bottom + 0.5) return true;
    if (child.scrollWidth > child.clientWidth + 1) return true;
  }
  return false;
}

function shrink(box, content, targets) {
  for (const t of targets) t.style.fontSize = '';
  const icon = typeof content.querySelector === 'function' ? content.querySelector(':scope > svg') : null;
  if (icon) icon.style.display = '';
  if (!box.isConnected || box.offsetParent === null) return;
  if (!overflows(box, content)) return;
  const u = unitPx();
  const base = targets.map((t) => parseFloat(getComputedStyle(t).fontSize) || 12);
  const pass = () => {
    let ratio = 1;
    for (let i = 0; i < 14; i++) {
      ratio *= 0.94;
      if (ratio < MIN_RATIO) break;
      targets.forEach((t, k) => { t.style.fontSize = `${Math.max(7.5 * u, base[k] * ratio).toFixed(2)}px`; });
      if (!overflows(box, content)) return true;
    }
    return false;
  };
  if (pass()) return;
  // Mot très long dans un petit bouton : on retire l'icône décorative pour laisser toute la place au texte
  if (icon && content.textContent.trim()) {
    icon.style.display = 'none';
    for (const t of targets) t.style.fontSize = '';
    if (!overflows(box, content) || pass()) return;
  }
  if (content.style) content.style.whiteSpace = 'normal';
}

function fitOne(el) {
  if (!el.classList.contains('sl-btn') && !el.classList.contains('title-cartouche-box')) { fitSelf(el); return; }
  if (el.classList.contains('title-cartouche-box')) {
    const targets = [...el.querySelectorAll('.home-title-h1, .home-subtitle')];
    const probe = {
      get scrollWidth() { return el.scrollWidth; },
      get clientWidth() { return el.clientWidth; },
      children: targets,
      getBoundingClientRect() {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight);
        const pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
        return { left: r.left + pl, right: r.right - pr, top: r.top + pt, bottom: r.bottom - pb, width: r.width - pl - pr, height: r.height - pt - pb };
      }
    };
    const inner = probe.getBoundingClientRect();
    const box = { isConnected: el.isConnected, offsetParent: el.offsetParent, getBoundingClientRect: () => inner };
    for (const t of targets) t.style.fontSize = '';
    const boxNow = { ...box, getBoundingClientRect: () => probe.getBoundingClientRect() };
    shrink(boxNow, probe, targets);
    return;
  }
  const content = el.querySelector(':scope > .sl-content');
  if (content) shrink(el, content, [el]);
}

// Titres et noms qui tiennent sur plusieurs lignes : on réduit seulement si un mot seul dépasse la largeur.
const SELF_FIT = '.modal-title, .relic-showcase-name, .relic-card-name, .drawer-ch-title, .shop-name, .playlist-row-title, .hud-stat-lbl';
const HOLDERS = '.sl-btn, .title-cartouche-box, ' + SELF_FIT;

function fitSelf(el) {
  el.style.fontSize = '';
  if (!el.isConnected || el.offsetParent === null) return;
  if (el.scrollWidth <= el.clientWidth + 1) return;
  const u = unitPx();
  const base = parseFloat(getComputedStyle(el).fontSize) || 12;
  let ratio = 1;
  for (let i = 0; i < 14 && el.scrollWidth > el.clientWidth + 1; i++) {
    ratio *= 0.94;
    if (ratio < MIN_RATIO) { el.style.overflowWrap = 'anywhere'; break; }
    el.style.fontSize = `${Math.max(7.5 * u, base * ratio).toFixed(2)}px`;
  }
}

export function fitTexts(root = document.body) {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  for (const el of root.querySelectorAll(SELF_FIT)) fitSelf(el);
  for (const el of root.querySelectorAll('.sl-btn, .title-cartouche-box')) fitOne(el);
}

export function installTextFit(roots) {
  if (typeof MutationObserver === 'undefined') return;
  let pending = new Set();
  let scheduled = false;
  let full = false;
  const run = () => {
    scheduled = false;
    if (full) {
      full = false;
      pending.clear();
      fitTexts(document.body);
      return;
    }
    const items = [...pending];
    pending = new Set();
    for (const el of items) if (el.isConnected && !el.classList.contains('sl-btn')) fitOne(el);
    for (const el of items) if (el.isConnected && el.classList.contains('sl-btn')) fitOne(el);
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(run);
  };
  const obs = new MutationObserver((muts) => {
    for (const m of muts) {
      const node = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!node) continue;
      const holder = node.closest(HOLDERS);
      if (holder) pending.add(holder);
      if (m.type === 'childList') {
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          if (n.matches?.(HOLDERS)) pending.add(n);
          n.querySelectorAll?.(HOLDERS).forEach((x) => pending.add(x));
        }
      }
    }
    if (pending.size) schedule();
  });
  for (const r of roots) if (r) obs.observe(r, { childList: true, subtree: true, characterData: true });
  if (document.fonts?.ready) document.fonts.ready.then(() => { full = true; schedule(); });
  window.addEventListener('orientationchange', () => { full = true; schedule(); });
}
