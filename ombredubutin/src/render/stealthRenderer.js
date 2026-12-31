// Moteur de rendu HD — L'Ombre du Butin (CONTE GAMES STUDIO)
// V3 « Fable 5.2 » : salles en volume précalculées à la définition réelle de l'écran (scenery.js),
// éclairage chaud physique + clair de lune, mobilier et vitrines de verre triés en profondeur (props.js),
// cambrioleuse, gardiens et chiens entièrement articulés (characters.js), caméra douce indépendante du nombre d'images.

import { getWorldForLevel } from '../core/constants.js';
import { drawHuman, drawHound, drawSoftShadow, PALETTES, preloadCharacterSprites } from './characters.js';
import { PropCache, LOOT_SPRITE, flame } from './props.js';
import { buildScene, STYLES } from './scenery.js';

const CHAR_SCALE = 1.3;
const TAU = Math.PI * 2;

function makeGlow(stops, S = 128) {
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S / 2);
  for (let i = 0; i < stops.length; i += 2) rg.addColorStop(stops[i], stops[i + 1]);
  g.fillStyle = rg; g.fillRect(0, 0, S, S);
  return c;
}

export class StealthRenderer {
  constructor(canvas, saveManager) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.save = saveManager;
    this.props = new PropCache();
    this.scene = null;
    this.sceneKey = '';
    this.relicImages = {};
    this.anim = new WeakMap();
    this.camX = 0; this.camY = 0; this.camInit = false;
    this.tilePx = 48;
    this.lastNow = 0;
    this.returnHintStart = -1;
    this.pathCache = { key: '', pts: null };
    this.tmpL = [1, 1, 1];
    this.glowWarm = null;
    this.motes = Array.from({ length: 30 }, (_, i) => ({ u: ((i * 73) % 100) / 100, v: ((i * 41) % 100) / 100, sp: 0.012 + (i % 5) * 0.006, r: 1.1 + (i % 3) * 0.8, ph: i * 1.13 }));
    if (typeof Image !== 'undefined') {
      preloadCharacterSprites();
      for (let i = 1; i <= 10; i++) {
        const img = new Image();
        img.src = `assets/relics/relic_${String(i).padStart(2, '0')}.webp`;
        this.relicImages[i] = img;
      }
    }
  }

  resize(w, h, dpr = 1, sceneDpr = dpr) {
    this.sceneDpr = sceneDpr; // définition des décors précalculés : fixe, même si la qualité adaptative réduit l'affichage
    const bw = Math.max(1, Math.round(w * dpr));
    const bh = Math.max(1, Math.round(h * dpr));
    if (this.canvas.width !== bw || this.canvas.height !== bh) {
      this.canvas.width = bw;
      this.canvas.height = bh;
    }
    this.cssW = w; this.cssH = h; this.dpr = dpr;
    this.backdrop = null; this.vignette = null;
  }

  _glows() {
    if (this.glowWarm) return;
    this.glowWarm = makeGlow([0, 'rgba(255,226,150,0.85)', 0.25, 'rgba(255,190,96,0.42)', 0.6, 'rgba(255,160,70,0.12)', 1, 'rgba(255,150,60,0)']);
    this.glowGold = makeGlow([0, 'rgba(255,236,150,0.8)', 0.5, 'rgba(255,206,90,0.25)', 1, 'rgba(255,206,90,0)']);
    this.glowGreen = makeGlow([0, 'rgba(70,255,170,0.75)', 0.5, 'rgba(50,235,150,0.22)', 1, 'rgba(50,235,150,0)']);
    this.glowRed = makeGlow([0, 'rgba(255,70,80,0.8)', 0.5, 'rgba(255,50,70,0.25)', 1, 'rgba(255,50,70,0)']);
  }

  // ------------------------------------------------------------ Cadrage
  _layout(engine) {
    const W = this.cssW || 390, H = this.cssH || 700;
    const g = engine.grid;
    if (this._bboxLevel !== engine.level) {
      let bx0 = engine.width, by0 = engine.height, bx1 = 0, by1 = 0;
      for (let y = 0; y < engine.height; y++) for (let x = 0; x < engine.width; x++) if (g[y][x] !== ' ') { bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); }
      this._bbox = [bx0, by0, bx1, by1];
      this._bboxLevel = engine.level;
    }
    const [bx0, by0, bx1, by1] = this._bbox;
    const bw = bx1 - bx0 + 1, bh = by1 - by0 + 1 + 0.9;
    const narrow = W < 640, short = H < 520, desktop = W >= 900 && H >= 560;
    const sf = this.safe || { top: 0, right: 0, bottom: 0, left: 0 }; // encoche / coins arrondis / barre du bas de l'appareil
    const topSafe = (short ? 38 : narrow ? 160 : 72) + sf.top;
    const botSafe = (short ? 14 : narrow ? 156 : 34) + sf.bottom;
    const side = (narrow ? 5 : 16) + Math.max(sf.left, sf.right);
    const availW = W - side * 2, availH = H - topSafe - botSafe;
    const fit = Math.min(availW / bw, availH / bh);
    let T;
    if (desktop) T = Math.max(56, Math.min(124, Math.max(fit, H / 11.2)));
    else if (short) T = Math.max(34, Math.min(60, Math.max(fit, H / 9.4)));
    else T = Math.max(34, Math.min(76, fit));
    const sd = this.sceneDpr || this.dpr || 1;
    T = Math.round(T * sd) / sd; // une tuile = un nombre entier de pixels réels : décors copiés point par point, parfaitement nets
    const wpx = bw * T, hpx = bh * T;
    let cx, cy;
    const p = engine.player;
    if (wpx <= availW) cx = side + (availW - wpx) / 2 - bx0 * T;
    else cx = Math.max(W - side - (bx1 + 1) * T, Math.min(side - bx0 * T, W / 2 - p.x * T));
    const y0 = (by0 - 0.5) * T;
    if (hpx <= availH) cy = topSafe + (availH - hpx) / 2 - y0;
    else cy = Math.max(H - botSafe - (y0 + hpx), Math.min(topSafe - y0, topSafe + availH * 0.52 - p.y * T));
    return { W, H, T, cx, cy };
  }

  _ensureScene(engine, world, T) {
    const W = this.cssW || 390;
    const dpr = this.sceneDpr || this.dpr || 1;
    let P = Math.max(3, Math.min(8, Math.ceil((W / T - engine.width) / 2) + 1));
    let ppt = T * dpr;
    const dimX = (engine.width + 2 * P) * ppt, dimY = (engine.height + 2 * P) * ppt;
    const s = Math.min(1, 4096 / Math.max(dimX, dimY), Math.sqrt(7.5e6 / (dimX * dimY)));
    ppt = Math.max(16, Math.round(ppt * s));
    const key = `${engine.level.id}|${engine.level.dailyDateKey || ''}|${ppt}|${P}`;
    if (this.scene && this.sceneKey === key) return;
    this.scene = buildScene(engine, world, ppt, P);
    this.sceneKey = key;
    this.props.setScale(Math.max(24, Math.round(T * dpr)));
  }

  // ------------------------------------------------------------ Boucle de rendu
  render(engine, nowSec, tFn) {
    const ctx = this.ctx;
    const dpr = this.dpr || 1;
    const world = getWorldForLevel(engine.level.worldId ? engine.level.worldId * 10 : engine.level.id);
    const reduced = Boolean(this.save?.data?.reducedEffects);
    const dt = Math.min(0.1, Math.max(0, nowSec - (this.lastNow || nowSec)));
    this.lastNow = nowSec;
    this._glows();

    const { W, H, T, cx, cy } = this._layout(engine);
    this.tilePx = T;
    if (!this.camInit || this._camLevel !== engine.level) { this.camX = cx; this.camY = cy; this.camInit = true; this._camLevel = engine.level; this.returnHintStart = -1; }
    else { const k = 1 - Math.exp(-dt * 7.5); this.camX += (cx - this.camX) * k; this.camY += (cy - this.camY) * k; }
    this._ensureScene(engine, world, T);
    const sc = this.scene;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const camXr = Math.round(this.camX * dpr) / dpr;
    const camYr = Math.round(this.camY * dpr) / dpr;
    const gw = engine.width, gh = engine.height, P = sc.P, k = sc.ppt;
    const vx0 = -camXr / T, vy0 = -camYr / T;
    const vx1 = (W - camXr) / T, vy1 = (H - camYr) / T;
    const coversViewport = (-P <= vx0) && (gw + P >= vx1) && (-P <= vy0) && (gh + P >= vy1);

    // 1. Nuit profonde autour du domaine (uniquement si le domaine ne couvre pas déjà 100 % du viewport)
    if (!coversViewport) {
      ctx.fillStyle = sc.st.ext === 'sea' ? '#07181f' : '#070f13';
      ctx.fillRect(0, 0, W, H);
    }

    ctx.save();
    ctx.translate(camXr, camYr);
    ctx.scale(T, T);

    // 2. Sol éclairé (crop strict au viewport visible : zéro overdraw hors-écran, netteté 4K 1:1)
    const exact = Math.abs(k - T * dpr) < 0.01;
    const sx0 = Math.max(0, Math.floor((vx0 + P) * k));
    const sy0 = Math.max(0, Math.floor((vy0 + P) * k));
    const sx1 = Math.min(sc.ground.width, Math.ceil((vx1 + P) * k));
    const sy1 = Math.min(sc.ground.height, Math.ceil((vy1 + P) * k));
    if (sx1 > sx0 && sy1 > sy0) {
      ctx.imageSmoothingEnabled = !exact;
      ctx.drawImage(sc.ground, sx0, sy0, sx1 - sx0, sy1 - sy0, sx0 / k - P, sy0 / k - P, (sx1 - sx0) / k, (sy1 - sy0) / k);
      ctx.imageSmoothingEnabled = true;
    }
    if (sc.st.ext === 'sea' && !reduced) this._drawSea(ctx, engine, nowSec);
    if (sc.st.ext === 'rails' && !reduced) this._drawRailSparks(ctx, engine, nowSec);

    // 3. Effets au sol : porte, lasers, traces, ondes, trajet conseillé, cônes de vision
    this._drawExit(ctx, engine, nowSec);
    this._drawLasers(ctx, engine, nowSec);
    this._drawGroundFx(ctx, engine, nowSec);
    this._drawPathHint(ctx, engine, nowSec);
    this._drawVision(ctx, engine, nowSec);
    this._drawEntityShadows(ctx, engine);

    // 4. Murs en volume (corniches, façades, fenêtres)
    { // seule la zone du bâtiment est copiée (le reste du calque des murs est vide)
      const [bx0, by0, bx1, by1] = sc.bbox;
      const x0 = bx0 - 1, y0 = by0 - 1, ww = bx1 - bx0 + 3, hh = by1 - by0 + 3.5, k = sc.ppt;
      ctx.imageSmoothingEnabled = !exact;
      ctx.drawImage(sc.walls, Math.round((x0 + P) * k), Math.round((y0 + P) * k), Math.round(ww * k), Math.round(hh * k), x0, y0, ww, hh);
      ctx.imageSmoothingEnabled = true;
    }
    if (!reduced) this._drawFlames(ctx, nowSec, false);

    // 5. Mobilier + trésors + personnages triés en profondeur
    this._drawSorted(ctx, engine, world, nowSec, dt, tFn);

    // 6. Lustres, flammes hautes, repères et particules
    this._drawOverhead(ctx, engine, nowSec, reduced);
    this._drawMarkers(ctx, engine, world, nowSec, tFn);
    for (const pt of engine.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, (pt.size * 0.9) / T * (T / 48), 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // 7. Atmosphère : poussières dorées / neige / pluie + vignette cinéma
    if (!reduced) this._drawAtmosphere(ctx, W, H, world, nowSec);
  }

  // ------------------------------------------------------------ Extérieurs animés
  _drawSea(ctx, engine, t) {
    const [bx0, by0, bx1, by1] = this.scene.bbox;
    ctx.strokeStyle = 'rgba(170,230,255,0.22)'; ctx.lineWidth = 0.035; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 26; i++) {
      const side = i % 2 ? bx1 + 2.2 + (i * 0.37) % 3.5 : bx0 - 1.2 - (i * 0.41) % 3.5;
      const y = by0 - 2 + ((i * 1.7 + t * 0.35) % (by1 - by0 + 5));
      const w = 0.5 + (i % 3) * 0.2, ph = Math.sin(t * 1.4 + i) * 0.12;
      ctx.moveTo(side + ph, y); ctx.quadraticCurveTo(side + ph + w / 2, y - 0.1, side + ph + w, y);
    }
    ctx.stroke();
  }

  _drawRailSparks(ctx, engine, t) {
    const [bx0, by0, bx1, by1] = this.scene.bbox;
    ctx.fillStyle = 'rgba(255,214,130,0.55)';
    for (let i = 0; i < 10; i++) {
      const x = i % 2 ? bx1 + 3.2 + ((i * 0.31) % 1) - 0.5 : bx0 - 2.2 + ((i * 0.37) % 1) - 0.5;
      const y = by0 - 3 + ((i * 2.3 + t * 9) % (by1 - by0 + 7));
      ctx.fillRect(x, y, 0.03, 0.5);
    }
  }

  // ------------------------------------------------------------ Effets au sol
  _drawExit(ctx, engine, t) {
    const ex = engine.entry.x + 0.5, ey = engine.entry.y + 0.5;
    if (engine.relic.taken) {
      const pulse = 0.7 + 0.3 * Math.sin(t * 5.2);
      const r = 1.9 * (0.9 + 0.1 * pulse);
      ctx.globalAlpha = 0.85 * pulse; ctx.drawImage(this.glowGreen, ex - r, ey - r, r * 2, r * 2); ctx.globalAlpha = 1;
      ctx.strokeStyle = `rgba(90,255,180,${0.5 + 0.4 * pulse})`; ctx.lineWidth = 0.05;
      ctx.beginPath(); ctx.ellipse(ex, ey, 0.42 + 0.06 * pulse, 0.3 + 0.04 * pulse, 0, 0, TAU); ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(90,255,180,0.55)'; ctx.lineWidth = 0.035;
      ctx.beginPath(); ctx.ellipse(ex, ey, 0.38, 0.27, 0, 0, TAU); ctx.stroke();
    }
  }

  _drawLasers(ctx, engine, t) {
    for (const l of engine.lasers) {
      const y = l.y + 0.5;
      for (const x of [l.x + 0.06, l.x + 0.94]) { // bornes émettrices en laiton
        ctx.fillStyle = '#2a2018'; ctx.fillRect(x - 0.06, y - 0.2, 0.12, 0.3);
        ctx.fillStyle = l.active ? '#ff4a58' : l.warning ? '#ffcf4a' : '#8a93a8';
        ctx.beginPath(); ctx.arc(x, y - 0.08, 0.04, 0, TAU); ctx.fill();
      }
      if (l.active) {
        const fl = 0.8 + 0.2 * Math.sin(t * 40);
        ctx.strokeStyle = `rgba(255,60,74,${0.35 * fl})`; ctx.lineWidth = 0.16;
        ctx.beginPath(); ctx.moveTo(l.x + 0.08, y - 0.08); ctx.lineTo(l.x + 0.92, y - 0.08); ctx.stroke();
        ctx.strokeStyle = `rgba(255,214,220,${0.95 * fl})`; ctx.lineWidth = 0.035; ctx.stroke();
        ctx.fillStyle = 'rgba(255,60,74,0.16)'; ctx.fillRect(l.x + 0.08, y - 0.02, 0.84, 0.16);
      } else if (l.warning) {
        ctx.strokeStyle = 'rgba(255,214,90,0.85)'; ctx.lineWidth = 0.03; ctx.setLineDash([0.08, 0.08]);
        ctx.beginPath(); ctx.moveTo(l.x + 0.08, y - 0.08); ctx.lineTo(l.x + 0.92, y - 0.08); ctx.stroke(); ctx.setLineDash([]);
      }
    }
  }

  _drawGroundFx(ctx, engine, t) {
    if (engine.level.showPatrolHints) {
      // rondes des gardiens : pointillés ivoire fléchés, comme sur la maquette
      ctx.lineCap = 'round';
      for (const gd of engine.guards) {
        const wps = gd.waypoints;
        if (!wps || wps.length < 2) continue;
        ctx.strokeStyle = 'rgba(255,244,214,0.5)'; ctx.lineWidth = 0.035; ctx.setLineDash([0.12, 0.12]); ctx.lineDashOffset = -t * 0.4;
        ctx.beginPath();
        wps.forEach((wp, i) => (i ? ctx.lineTo(wp.x + 0.5, wp.y + 0.5) : ctx.moveTo(wp.x + 0.5, wp.y + 0.5)));
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(255,244,214,0.6)';
        for (const wp of [wps[0], wps[wps.length - 1]]) { ctx.beginPath(); ctx.arc(wp.x + 0.5, wp.y + 0.5, 0.06, 0, TAU); ctx.fill(); }
      }
    }
    for (const fs of engine.footsteps) {
      ctx.save(); ctx.translate(fs.x, fs.y); ctx.rotate(fs.angle);
      ctx.fillStyle = `rgba(255,236,200,${fs.alpha * 0.22})`;
      ctx.beginPath(); ctx.ellipse(0, 0, 0.07, 0.04, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    for (const rp of engine.ripples) {
      ctx.strokeStyle = rp.color; ctx.globalAlpha = rp.alpha * 0.9;
      ctx.lineWidth = 0.05; ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.82, 0, 0, TAU); ctx.stroke();
      ctx.lineWidth = 0.03; ctx.beginPath(); ctx.ellipse(rp.x, rp.y, Math.max(0.04, rp.r * 0.62), Math.max(0.03, rp.r * 0.5), 0, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  _bfs(engine, sx, sy, tx, ty) {
    const w = engine.width, h = engine.height;
    const prev = new Int16Array(w * h).fill(-1);
    const q = [sx + sy * w]; prev[sx + sy * w] = sx + sy * w;
    const tgt = tx + ty * w;
    let found = -1;
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi];
      const x = c % w, y = (c / w) | 0;
      if (Math.abs(x - tx) + Math.abs(y - ty) <= (engine.isTileBlocked(tx, ty) ? 1 : 0)) { found = c; break; }
      for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        const nx = x + dx, ny = y + dy, n = nx + ny * w;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h || prev[n] !== -1 || engine.isTileBlocked(nx, ny) || (engine.playerSolid && engine.playerSolid.has(`${nx},${ny}`) && !(nx === tx && ny === ty))) continue;
        prev[n] = c; q.push(n);
      }
    }
    if (found < 0) return null;
    const pts = [];
    for (let c = found; ; c = prev[c]) { pts.push([(c % w) + 0.5, ((c / w) | 0) + 0.5]); if (prev[c] === c) break; }
    pts.reverse();
    if (found !== tgt) pts.push([tx + 0.5, ty + 0.5]);
    return pts;
  }

  _drawPathHint() {
    // Pointillés verts volontairement supprimés (demande d'Anthony : aucun chemin guidé en pointillés verts).
  }

  _drawVision(ctx, engine, t) {
    for (const gd of engine.guards) {
      const poly = gd.visionPoly;
      if (!poly || poly.length < 3) continue;
      const g = ctx.createRadialGradient(gd.x, gd.y, 0.05, gd.x, gd.y, gd.viewDist);
      if (gd.state === 'chase') {
        const pu = 0.5 + 0.14 * Math.sin(t * 12);
        g.addColorStop(0, `rgba(255,60,74,${pu})`); g.addColorStop(1, 'rgba(255,50,66,0.16)');
      } else if (gd.state === 'investigate') {
        g.addColorStop(0, 'rgba(255,196,70,0.5)'); g.addColorStop(1, 'rgba(250,176,50,0.10)');
      } else {
        g.addColorStop(0, 'rgba(240,66,82,0.50)'); g.addColorStop(0.6, 'rgba(226,52,70,0.26)'); g.addColorStop(1, 'rgba(220,46,66,0.07)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(poly[0].x, poly[0].y);
      for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i].x, poly[i].y);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = gd.state === 'investigate' ? 'rgba(255,214,110,0.38)' : 'rgba(255,128,140,0.34)';
      ctx.lineWidth = 0.022; ctx.stroke();
    }
  }

  // ------------------------------------------------------------ Personnages
  _state(obj, x, y, angle) {
    let s = this.anim.get(obj);
    if (!s) {
      const f = Math.cos(angle) < -0.05 ? -1 : 1;
      s = { move: 0, crouch: 0, angle, lx: x, ly: y, seed: Math.random() * 10, facing: f, turn: 0 };
      this.anim.set(obj, s);
    }
    return s;
  }

  _drawEntityShadows(ctx, engine) {
    const p = engine.player;
    if (!p.hiddenSpotId) drawSoftShadow(ctx, p.x + 0.04, p.y + 0.04, p.crouched ? 0.52 : 0.45, 0.23, 0.96);
    for (const gd of engine.guards) drawSoftShadow(ctx, gd.x + 0.04, gd.y + 0.04, gd.archetype === 'hound' ? 0.56 : 0.48, 0.25, 0.96);
  }

  _drawPlayer(ctx, engine, t, dt) {
    const p = engine.player;
    const s = this._state(p, p.x, p.y, p.angle);
    const k = 1 - Math.exp(-dt * 12);
    s.move += ((p.moving ? 1 : 0) - s.move) * k;
    s.crouch += ((p.crouched ? 1 : 0) - s.crouch) * k;
    let d = p.angle - s.angle; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU;
    const prevAng = s.angle;
    s.angle += d * (1 - Math.exp(-dt * 16));
    const angVel = dt > 0.001 ? ((s.angle - prevAng) / dt) : 0;
    s.turn += (angVel - s.turn) * (1 - Math.exp(-dt * 10));
    const L = this.scene.lightAt(p.x, p.y, this.tmpL);
    if (!p.hiddenSpotId) { // anneau lumineux discret sous ses bottes (repère de la maquette)
      ctx.strokeStyle = p.crouched ? 'rgba(110,200,255,0.9)' : 'rgba(70,255,170,0.9)'; ctx.lineWidth = 0.035;
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 0.03, 0.36, 0.21, 0, 0, TAU); ctx.stroke();
    }
    const picking = p.isLockpicking || (p.lockpickProgress > 0.02 && !engine.relic.taken && engine.input.stealHeld);
    let ang = s.angle;
    if (picking) ang = Math.atan2(engine.relic.y + 0.5 - p.y, engine.relic.x + 0.5 - p.x);
    const fdx = Math.cos(ang);
    if (fdx > 0.12) s.facing = 1;
    else if (fdx < -0.12) s.facing = -1;
    drawHuman(ctx, {
      x: p.x, y: p.y, angle: ang, phase: p.walkPhase, move: s.move, crouch: s.crouch, kind: 'hero', pal: PALETTES.hero,
      light: L, time: t, seed: s.seed, action: picking ? 'pick' : null, stride: p.crouched ? 0.2 : 0.17, scale: CHAR_SCALE,
      alpha: p.hiddenSpotId ? 0.38 : 1, loot: engine.relic.taken, facing: s.facing, turn: s.turn
    });
  }

  _drawGuard(ctx, gd, world, t, dt) {
    const s = this._state(gd, gd.x, gd.y, gd.angle);
    const sp = dt > 0 ? Math.hypot(gd.x - s.lx, gd.y - s.ly) / dt : 0;
    s.lx = gd.x; s.ly = gd.y;
    const k = 1 - Math.exp(-dt * 12);
    s.move += ((sp > 0.25 ? 1 : 0) - s.move) * k;
    let d = gd.angle - s.angle; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU;
    const prevAng = s.angle;
    s.angle += d * (1 - Math.exp(-dt * 14));
    const angVel = dt > 0.001 ? ((s.angle - prevAng) / dt) : 0;
    s.turn += (angVel - s.turn) * (1 - Math.exp(-dt * 10));
    const fdx = Math.cos(gd.angle);
    if (fdx > 0.12) s.facing = 1;
    else if (fdx < -0.12) s.facing = -1;
    const L = this.scene.lightAt(gd.x, gd.y, this.tmpL);
    L[0] = Math.min(1.15, L[0] + 0.12); L[1] = Math.min(1.1, L[1] + 0.09); L[2] = Math.min(1.05, L[2] + 0.04); // éclairé par sa propre lanterne
    if (gd.archetype === 'hound') {
      drawHound(ctx, { x: gd.x, y: gd.y, angle: gd.angle, phase: gd.walkPhase * 1.15, move: s.move, light: L, time: t, seed: s.seed, scale: CHAR_SCALE, facing: s.facing, turn: s.turn });
      return;
    }
    let palKey = this.scene.st.guard, kind = 'guard';
    if (gd.archetype === 'inspector') { palKey = 'inspector'; kind = 'inspector'; }
    else if (gd.archetype === 'captain') { palKey = 'captain'; kind = 'captain'; }
    // halo de lanterne au sol devant le gardien
    const lx = gd.x + Math.cos(gd.angle) * 0.35, ly = gd.y + Math.sin(gd.angle) * 0.35;
    const fl = 0.9 + 0.1 * Math.sin(t * 15 + s.seed);
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.34 * fl;
    ctx.drawImage(this.glowWarm, lx - 1.05, ly - 0.95, 2.1, 1.9);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    drawHuman(ctx, {
      x: gd.x, y: gd.y, angle: gd.angle, phase: gd.walkPhase, move: s.move, crouch: 0, kind, pal: PALETTES[palKey] || PALETTES.guard_blue,
      light: L, time: t, seed: s.seed, lantern: true, stride: 0.19, scale: CHAR_SCALE, plainCuffs: kind === 'inspector', facing: s.facing, turn: s.turn
    });
  }

  _drawSorted(ctx, engine, world, t, dt, tFn) {
    const sc = this.scene;
    const list = this._list || (this._list = []);
    list.length = 0;
    for (const it of sc.tall) if (!it.overhead) list.push({ y: it.y, k: 0, it });
    for (const bl of engine.bonusLoots) if (!bl.taken) list.push({ y: bl.y + 0.62, k: 1, it: bl });
    list.push({ y: engine.relic.y + 0.72, k: 2 });
    list.push({ y: engine.player.y, k: 3 });
    for (const gd of engine.guards) list.push({ y: gd.y, k: 4, it: gd });
    list.sort((a, b) => a.y - b.y);
    const p = engine.player;
    for (const e of list) {
      if (e.k === 0) {
        const it = e.it;
        let sway = 0;
        if (it.hide) {
          const occupied = p.hiddenSpotId === it.hide.id;
          const near = Math.hypot(p.x - (it.hide.x + 0.5), p.y - (it.hide.y + 0.5)) <= 1.2;
          if (occupied || near) {
            const r = 0.95 + 0.06 * Math.sin(t * 4);
            ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = occupied ? 0.8 : 0.4;
            ctx.drawImage(occupied ? this.glowGreen : this.glowGold, it.x - r, it.y - 0.45 - r, r * 2, r * 2);
            ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
          }
          if (it.name === 'curtain') sway = Math.sin(t * 1.7 + it.x) * 0.012;
        }
        if (it.lure && it.lure.cooldown > 0) ctx.globalAlpha = 0.6;
        if (sway) { ctx.save(); ctx.transform(1, 0, sway, 1, -sway * it.y, 0); this.props.draw(ctx, it.name, it.x, it.y, it.variant); ctx.restore(); }
        else this.props.draw(ctx, it.name, it.x, it.y, it.variant);
        ctx.globalAlpha = 1;
      } else if (e.k === 1) {
        const bl = e.it;
        const bx = bl.x + 0.5, by = bl.y + 0.56;
        const bob = Math.sin(t * 3.4 + bl.pulse) * 0.04;
        drawSoftShadow(ctx, bx + 0.02, by + 0.1, 0.24, 0.13, 0.9);
        const gr = 0.56 + 0.05 * Math.sin(t * 5 + bl.pulse);
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.75;
        ctx.drawImage(bl.kind === 'gem' ? this.glowGreen : this.glowGold, bx - gr, by - 0.16 - gr, gr * 2, gr * 2);
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        this.props.draw(ctx, LOOT_SPRITE[bl.kind] || 'loot_purse', bx, by - 0.12 + bob, 0, 1.05);
        // étincelle qui tourne
        const sa = t * 2.2 + bl.pulse, sx = bx + Math.cos(sa) * 0.2, sy = by - 0.2 + Math.sin(sa) * 0.12;
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath(); ctx.moveTo(sx, sy - 0.06); ctx.lineTo(sx + 0.014, sy - 0.014); ctx.lineTo(sx + 0.06, sy); ctx.lineTo(sx + 0.014, sy + 0.014); ctx.lineTo(sx, sy + 0.06); ctx.lineTo(sx - 0.014, sy + 0.014); ctx.lineTo(sx - 0.06, sy); ctx.lineTo(sx - 0.014, sy - 0.014); ctx.fill();
      } else if (e.k === 2) {
        this._drawVitrine(ctx, engine, world, t);
      } else if (e.k === 3) {
        this._drawPlayer(ctx, engine, t, dt);
      } else {
        this._drawGuard(ctx, e.it, world, t, dt);
      }
    }
  }

  _drawVitrine(ctx, engine, world, t) {
    const rx = engine.relic.x + 0.5, ry = engine.relic.y + 0.72;
    this.props.draw(ctx, 'vitrine_base', rx, ry, 0);
    const topY = ry - 0.42 * 0.62;
    if (!engine.relic.taken) {
      const pulse = 0.82 + 0.18 * Math.sin(t * 3.4);
      const r = 0.95 * pulse;
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.85;
      ctx.drawImage(this.glowGold, rx - r, topY - 0.25 - r, r * 2, r * 2);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      const img = this.relicImages[world.id];
      if (img && img.complete && img.naturalWidth > 0) {
        const s = 0.56, bob = Math.sin(t * 2.6) * 0.012;
        ctx.drawImage(img, rx - s / 2, topY - 0.02 - s + bob, s, s);
      }
      this.props.draw(ctx, 'vitrine_glass', rx, ry, 0);
      // éclat qui glisse sur le verre
      const gl = (t * 0.45) % 1;
      ctx.fillStyle = `rgba(255,255,255,${0.35 * Math.sin(gl * Math.PI)})`;
      ctx.beginPath(); ctx.ellipse(rx - 0.3 + gl * 0.6, topY - 0.2, 0.03, 0.2, 0.35, 0, TAU); ctx.fill();
    } else {
      ctx.globalAlpha = 0.5; this.props.draw(ctx, 'vitrine_glass', rx, ry, 0); ctx.globalAlpha = 1;
    }
    const p = engine.player;
    if (p.lockpickProgress > 0.02 && !engine.relic.taken) { // jauge de crochetage en anneau doré
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(20,12,4,0.8)'; ctx.lineWidth = 0.13;
      ctx.beginPath(); ctx.arc(rx, topY - 0.3, 0.56, -Math.PI / 2, Math.PI * 1.5); ctx.stroke();
      ctx.strokeStyle = '#ffe07a'; ctx.lineWidth = 0.085;
      ctx.beginPath(); ctx.arc(rx, topY - 0.3, 0.56, -Math.PI / 2, -Math.PI / 2 + TAU * p.lockpickProgress); ctx.stroke();
    }
  }

  // ------------------------------------------------------------ Lumières vivantes & repères
  _drawFlames(ctx, t, high) {
    const fl = this.scene.flames;
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < fl.length; i++) {
      const f = fl[i];
      if (Boolean(f.wall || f.steady) === high) continue;
      if (f.top) continue;
      const k = f.steady ? 0.95 + 0.05 * Math.sin(t * 3 + i) : 0.82 + 0.12 * Math.sin(t * 11 + i * 1.7) + 0.06 * Math.sin(t * 23 + i);
      const r = f.r * (0.9 + 0.2 * k);
      ctx.globalAlpha = 0.55 * k;
      ctx.drawImage(this.glowWarm, f.x - r, f.y - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < fl.length; i++) {
      const f = fl[i];
      if (Boolean(f.wall || f.steady) === high || f.top || f.steady) continue;
      const j = Math.sin(t * 13 + i * 2.1) * 0.008;
      flame(ctx, f.x + j, f.y, 0.85 + 0.12 * Math.sin(t * 17 + i));
    }
  }

  _drawOverhead(ctx, engine, t, reduced) {
    if (!reduced) this._drawFlames(ctx, t, true);
    for (const it of this.scene.tall) {
      if (!it.overhead) continue;
      if (it.clock) { // aiguilles de l'horloge murale, à l'heure réelle du jeu
        ctx.strokeStyle = '#1c120a'; ctx.lineCap = 'round';
        const a1 = t * 0.35, a2 = t * 0.03;
        ctx.lineWidth = 0.022; ctx.beginPath(); ctx.moveTo(it.x, it.y); ctx.lineTo(it.x + Math.cos(a1) * 0.13, it.y + Math.sin(a1) * 0.13); ctx.stroke();
        ctx.lineWidth = 0.03; ctx.beginPath(); ctx.moveTo(it.x, it.y); ctx.lineTo(it.x + Math.cos(a2) * 0.09, it.y + Math.sin(a2) * 0.09); ctx.stroke();
        continue;
      }
      // grand lustre suspendu : léger balancement, flammes vacillantes
      const sway = Math.sin(t * 0.8 + it.x) * 0.02;
      ctx.save(); ctx.translate(it.x + sway, it.y - 0.5); ctx.scale(1.5, 1.5);
      ctx.globalAlpha = 0.96;
      this.props.draw(ctx, 'chandelier', 0, 0, 0);
      ctx.restore(); ctx.globalAlpha = 1;
      if (!reduced) {
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 8; i++) {
          const a = i * 0.785, fx = it.x + sway + Math.cos(a) * 0.63, fy = it.y - 0.5 + Math.sin(a) * 0.63 - 0.06;
          const k = 0.85 + 0.15 * Math.sin(t * 12 + i * 1.9);
          ctx.globalAlpha = 0.6 * k; ctx.drawImage(this.glowWarm, fx - 0.34, fy - 0.34, 0.68, 0.68);
        }
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        for (let i = 0; i < 8; i++) { const a = i * 0.785; flame(ctx, it.x + sway + Math.cos(a) * 0.63, it.y - 0.5 + Math.sin(a) * 0.63 - 0.07, 0.9); }
      }
    }
  }

  _badge(ctx, x, y, sym, c0, c1) {
    ctx.fillStyle = 'rgba(8,4,2,0.85)'; ctx.beginPath(); ctx.arc(x, y, 0.24, 0, TAU); ctx.fill();
    const g = ctx.createRadialGradient(x - 0.06, y - 0.08, 0.02, x, y, 0.22);
    g.addColorStop(0, c0); g.addColorStop(1, c1);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 0.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#ffe9a6'; ctx.lineWidth = 0.03; ctx.stroke();
    ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = 'rgba(20,8,4,0.9)'; ctx.lineWidth = 0.045;
    ctx.font = 'bold 0.3px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText(sym, x, y + 0.015); ctx.fillText(sym, x, y + 0.015);
  }

  _drawMarkers(ctx, engine, world, t, tFn) {
    // état des gardiens au-dessus de leur tête
    for (const gd of engine.guards) {
      if (gd.state !== 'investigate' && gd.state !== 'chase') continue;
      const b = Math.abs(Math.sin(t * 9)) * 0.08;
      const hy = gd.y - (gd.archetype === 'hound' ? 1.02 : 1.66) - b;
      if (gd.state === 'chase') this._badge(ctx, gd.x, hy, '!', '#ff8a94', '#b0101e');
      else this._badge(ctx, gd.x, hy, '?', '#ffe89a', '#c07a10');
    }
    const p = engine.player;
    // losange doré au-dessus de la relique / flèche verte au-dessus de la sortie
    if (!engine.relic.taken) {
      const x = engine.relic.x + 0.5, y = engine.relic.y - 0.55 + Math.sin(t * 4) * 0.05;
      ctx.fillStyle = 'rgba(20,10,2,0.8)'; ctx.beginPath(); ctx.moveTo(x, y - 0.2); ctx.lineTo(x + 0.2, y); ctx.lineTo(x, y + 0.2); ctx.lineTo(x - 0.2, y); ctx.closePath(); ctx.fill();
      const g = ctx.createLinearGradient(x - 0.15, y - 0.15, x + 0.15, y + 0.15); g.addColorStop(0, '#fff6c4'); g.addColorStop(0.5, '#f2c04a'); g.addColorStop(1, '#a86c10');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - 0.15); ctx.lineTo(x + 0.15, y); ctx.lineTo(x, y + 0.15); ctx.lineTo(x - 0.15, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.moveTo(x, y - 0.1); ctx.lineTo(x + 0.045, y - 0.02); ctx.lineTo(x - 0.05, y - 0.02); ctx.closePath(); ctx.fill();
    } else {
      const x = engine.entry.x + 0.5, y = engine.entry.y - 0.35 + Math.sin(t * 6) * 0.07;
      ctx.fillStyle = 'rgba(2,24,12,0.85)'; ctx.strokeStyle = '#b8ffdc'; ctx.lineWidth = 0.03;
      ctx.beginPath(); ctx.moveTo(x, y + 0.24); ctx.lineTo(x - 0.2, y); ctx.lineTo(x - 0.08, y); ctx.lineTo(x - 0.08, y - 0.22); ctx.lineTo(x + 0.08, y - 0.22); ctx.lineTo(x + 0.08, y); ctx.lineTo(x + 0.2, y); ctx.closePath();
      ctx.fillStyle = '#38ff9c'; ctx.fill(); ctx.stroke();
    }
    // étiquette « CACHETTE » près d'une cachette utilisable
    for (const hs of engine.hidingSpots) {
      const occupied = p.hiddenSpotId === hs.id;
      const near = Math.hypot(p.x - (hs.x + 0.5), p.y - (hs.y + 0.5)) <= 1.45;
      if (!occupied && !near) continue;
      const label = tFn ? tFn('hideout_tag') : 'CACHETTE';
      const x = hs.x + 0.5, y = hs.y - 0.72;
      ctx.font = '700 0.2px Lora, "Noto Sans", "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(6,10,18,0.92)'; ctx.lineWidth = 0.07;
      ctx.strokeText(label, x, y);
      ctx.fillStyle = occupied ? '#5cffb0' : '#ffe9b0'; ctx.fillText(label, x, y);
    }
    // flèche d'accueil tant que le premier pas n'est pas fait (niveau 1)
    if (!engine.hasStarted && Number(engine.level.id) === 1 && !engine.paused) {
      const x = p.x, y = p.y - 1.68 + Math.sin(t * 5) * 0.06;
      ctx.fillStyle = '#ffe278'; ctx.strokeStyle = '#2e1804'; ctx.lineWidth = 0.04; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x, y + 0.22); ctx.lineTo(x - 0.17, y); ctx.lineTo(x - 0.06, y); ctx.lineTo(x - 0.06, y - 0.2); ctx.lineTo(x + 0.06, y - 0.2); ctx.lineTo(x + 0.06, y); ctx.lineTo(x + 0.17, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  _drawAtmosphere(ctx, W, H, world, t) {
    if (world.id === 7) {
      ctx.strokeStyle = 'rgba(175,215,255,0.16)'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 20; i++) { const rx = (i * 97 + t * 92) % W, ry = (i * 67 + t * 440) % H; ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 15); }
      ctx.stroke();
    } else if (world.id === 5) {
      ctx.fillStyle = 'rgba(232,246,255,0.6)';
      for (const m of this.motes) {
        const mx = (m.u * W + Math.sin(t + m.ph) * 20 + W) % W, my = ((m.v + t * m.sp * 1.6) % 1) * H;
        ctx.beginPath(); ctx.arc(mx, my, m.r * 1.2, 0, TAU); ctx.fill();
      }
    } else {
      ctx.fillStyle = 'rgba(255,230,150,1)';
      for (const m of this.motes) {
        const mx = ((m.u + t * m.sp * 0.4) % 1) * W, my = ((m.v - t * m.sp * 0.5 + 10) % 1) * H;
        ctx.globalAlpha = 0.12 + 0.3 * Math.abs(Math.sin(t * 1.6 + m.ph));
        ctx.beginPath(); ctx.arc(mx, my, m.r, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }
}

export { STYLES };
