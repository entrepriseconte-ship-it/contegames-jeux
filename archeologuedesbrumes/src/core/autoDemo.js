// L’Archéologue des Brumes — Mesure automatique de fluidité (finition Fable 5.2)
// Adresse du jeu + « ?demo=1&fps=1 » : le jeu joue tout seul pendant 70 secondes (vraies fouilles),
// puis affiche le résultat : images par seconde (moyenne et minimum) et rapport du chrono.
// N'est chargé que si « demo=1 » est dans l'adresse : aucun effet pour les joueurs.

const DURATION_MS = 70000;

function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

export async function runAutoDemo(app) {
  const t0 = performance.now();
  const fpsAll = [];
  let game = 0;
  let real = 0;
  let level = 1;
  const collect = () => {
    const s = window.__ARCH_PERF__();
    if (s.view === 'game' && s.samples > 0) {
      fpsAll.push({ avg: s.avg, min: s.min, n: s.samples });
      game += s.gameSec;
      real += s.realSec;
    }
  };
  // passer l'âge / le consentement / le tutoriel s'ils s'affichent (mesure seulement)
  app.save.data.seenTutorials = { ...(app.save.data.seenTutorials || {}), basics: true, crust: true };
  app.closeModal();
  await wait(2500); // accueil
  while (performance.now() - t0 < DURATION_MS) {
    app.startLevel(level, false);
    await wait(900);
    const e = app.engine;
    if (!e) break;
    while (e.phase !== 'dig' && app.engine === e) await wait(100); // observation réelle
    await wait(1200);
    const cells = [];
    for (let r = 0; r < e.rows; r++) for (let c = 0; c < e.cols; c++) cells.push(e.grid[r][c]);
    const empty = cells.find((k) => !k.isObstacle && k.relicIndex < 0 && !k.hasCrust);
    if (empty && level % 2 === 1) { app._performDig(empty.r, empty.c); await wait(700); }
    for (const k of cells) {
      if (app.engine !== e || e.phase !== 'dig') break;
      if (k.relicIndex < 0 || k.isObstacle) continue;
      if (k.hasCrust) { app._performDig(k.r, k.c); await wait(450); }
      app._performDig(k.r, k.c);
      await wait(750);
    }
    await wait(2200); // fenêtre de victoire + confettis
    collect();
    app.closeModal();
    level = level >= 8 ? 1 : level + 1;
  }
  app.showHome();
  const n = fpsAll.reduce((a, b) => a + b.n, 0) || 1;
  const avg = fpsAll.reduce((a, b) => a + b.avg * b.n, 0) / n;
  const min = fpsAll.length ? Math.min(...fpsAll.map((x) => x.min)) : 0;
  const ratio = real > 0 ? game / real : 1;
  const okFps = avg >= 57 && min >= 50;
  const okChrono = ratio >= 0.98 && ratio <= 1.02;
  const result = { avg, min, ratio, seconds: (performance.now() - t0) / 1000, dpr: window.devicePixelRatio, w: innerWidth, h: innerHeight, canvas: window.__ARCH_PERF__().canvas, ua: navigator.userAgent };
  window.__ARCH_DEMO_RESULT__ = result;
  try { localStorage.setItem('archeologue_f52_mesure', JSON.stringify(result)); } catch {}
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:500;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.86);color:#fff;font:700 22px/1.5 Georgia,serif;text-align:center;padding:24px;direction:ltr';
  box.innerHTML = `<div>MESURE DE FLUIDITÉ (70 secondes de jeu)<br><br>
    Images par seconde : moyenne <b>${avg.toFixed(1)}</b> · minimum <b>${min.toFixed(0)}</b> ${okFps ? '✅' : '❌'}<br>
    Chrono du jeu ÷ temps réel : <b>${ratio.toFixed(3)}</b> ${okChrono ? '✅' : '❌'}<br>
    Écran ${innerWidth} × ${innerHeight} · densité ${window.devicePixelRatio} · plateau ${result.canvas}<br><br>
    <span style="font-size:16px">Règle : moyenne ≥ 57, minimum ≥ 50, chrono entre 0,98 et 1,02.<br>Cliquez pour fermer.</span></div>`;
  box.addEventListener('click', () => box.remove());
  document.body.appendChild(box);
  return result;
}
