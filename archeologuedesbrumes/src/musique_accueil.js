/* Conte Games Studio — musique d'accueil dès la première seconde, version « relais » (30/12/2026).
   Chargé tout en haut de index.html : la musique part AVANT les images et le reste du jeu.
   Dès que le jeu lance sa propre musique, celle-ci prend le relais (même morceau = même endroit, sinon fondu court).
   Si le navigateur bloque le son, la musique part au tout premier toucher. Ne pas retirer cette ligne de index.html. */
(function () {
  'use strict';
  var C = {"piste":"assets/audio/music/01_theme_expedition.mp3","vol":0.72,"debut":1.35,"musiques":["01_theme_expedition.mp3","02_ch1_jungle_brumes.mp3","03_ch2_canyon_gres.mp3","04_ch3_grotte_glacee.mp3","05_ch4_temple_englouti.mp3","06_ch5_foret_pierres.mp3","07_ch6_cite_troglodyte.mp3","08_ch7_plateau_volcanique.mp3","09_ch8_desert_astronomie.mp3","10_ch9_ruines_cotieres.mp3"]};
  if (typeof window === 'undefined' || typeof window.Audio === 'undefined' || window.CGAccueil) return;
  var HP = HTMLMediaElement.prototype, jouer = HP.play;
  function base(u) { return String(u || '').split(/[?#]/)[0].split('/').pop(); }
  var noms = {}; C.musiques.forEach(function (f) { noms[f] = 1; });

  /* Réglages déjà enregistrés par le joueur : musique coupée ou volume choisi */
  function reglages() {
    var r = { muet: false, vol: C.vol }, brut = null;
    try {
      if (C.brutMuet && localStorage.getItem(C.brutMuet) === (C.brutValeur || '1')) r.muet = true;
      if (C.brutVol && (brut = localStorage.getItem(C.brutVol)) !== null && isFinite(+brut)) r.vol = Math.min(1, +brut * (C.facteur || 1));
      for (var i = 0; i < localStorage.length; i++) {
        var txt = localStorage.getItem(localStorage.key(i));
        if (!txt || txt.charAt(0) !== '{' || !/mus|mute|audio/i.test(txt)) continue;
        try { lire(JSON.parse(txt)); } catch (e) {}
      }
    } catch (e) {}
    function lire(o) {
      if (!o || typeof o !== 'object') return;
      [o, o.settings, o.audio, o.data, o.options, o.data && o.data.settings, o.data && o.data.audio, o.state, o.state && o.state.settings].forEach(function (s) {
        if (!s || typeof s !== 'object') return;
        if (s.muted === true || s.musicMuted === true || s.musicEnabled === false || s.musicOn === false || s.music === false || s.bgm === false || s.audioEnabled === false) r.muet = true;
        ['musicVol', 'musicVolume', 'volMusic', 'volumeMusique', 'mus', 'music'].forEach(function (k) {
          if (typeof s[k] === 'number' && isFinite(s[k])) r.vol = Math.max(0, Math.min(1, s[k] * (C.facteur || 1)));
        });
      });
    }
    if (r.vol <= 0.001) r.muet = true;
    return r;
  }

  var el = new Audio(), fini = false, coupe = false, jeu = [], cible = C.vol, depuis = 0, t = 0;
  el.preload = 'auto'; el.loop = true;
  try { el.setAttribute('playsinline', ''); el.setAttribute('webkit-playsinline', ''); } catch (e) {}
  el.src = C.piste;
  if (C.debut) { try { el.currentTime = C.debut; } catch (e) {} }

  function lancer() {
    if (fini || coupe || document.hidden || !el.paused || depuis) return;
    var r = reglages(); if (r.muet) return;
    cible = r.vol; el.volume = cible;
    var p = jouer.call(el); if (p && p.catch) p.catch(function () {});
  }
  function finir() {
    if (fini) return; fini = true; clearInterval(t);
    gestes.forEach(function (g) { window.removeEventListener(g, geste, true); });
    document.removeEventListener('visibilitychange', vue);
    if (HP.play === relaisPlay) HP.play = jouer;
    if (BS && BS.start === relaisTampon) BS.start = depart;
    el.pause(); el.removeAttribute('src'); el.load(); jeu = [];
  }
  function audible(a) { return !a.paused && !a.ended && !a.muted && a.volume > 0.01 && a.readyState > 2; }

  /* Le jeu lance un de ses morceaux : on le retient, et la boucle ci-dessous fait le passage */
  function relaisPlay() {
    if (!fini && this !== el && jeu.indexOf(this) < 0 && noms[base(this.currentSrc || this.src)]) {
      jeu.push(this);
      if (!el.paused && base(this.src) === base(C.piste) && this.currentTime < 0.5) { try { this.currentTime = el.currentTime + 0.05; } catch (e) {} }
    }
    return jouer.apply(this, arguments);
  }
  HP.play = relaisPlay;
  /* Musique jouée depuis la mémoire (Web Audio) : un son de plus de 20 s = la musique du jeu */
  var BS = window.AudioBufferSourceNode && AudioBufferSourceNode.prototype, depart = BS && BS.start;
  function relaisTampon() { if (!fini && this.buffer && this.buffer.duration > 20 && this.context.state === 'running') setTimeout(finir, 150); return depart.apply(this, arguments); }
  if (BS) BS.start = relaisTampon;

  var tours = 0;
  t = setInterval(function () {
    if (!depuis && ++tours % 6 === 0) {
      var r = reglages();
      if (r.muet) { if (!el.paused) el.pause(); }
      else if (parti && el.paused) lancer();
      else if (!el.paused && Math.abs(r.vol - cible) > 0.01) { cible = r.vol; el.volume = cible; }
    }
    var a = jeu.filter(audible)[0];
    if (!a) { if (depuis) { depuis = 0; el.volume = cible; if (parti) lancer(); } return; }
    if (!depuis) depuis = Date.now();
    var k = Math.min(1, (Date.now() - depuis) / (base(a.currentSrc) === base(C.piste) ? 150 : 600));
    if (el.paused || k >= 1) finir(); else el.volume = cible * (1 - k);
  }, 50);

  var parti = false, gestes = ['pointerdown', 'touchend', 'mousedown', 'click', 'keydown'];
  el.addEventListener('playing', function () { parti = true; });
  el.addEventListener('error', finir);
  function geste() {
    if (parti || fini) return;
    lancer();
  }
  gestes.forEach(function (g) { window.addEventListener(g, geste, { capture: true, passive: true }); });
  function vue() { if (document.hidden) el.pause(); else if (parti) lancer(); }
  document.addEventListener('visibilitychange', vue);
  lancer();

  window.CGAccueil = {
    relais: true,
    etat: function () { return { fini: fini, joue: !fini && !el.paused, t: fini ? 0 : el.currentTime, vol: el.volume }; },
    fichier: function () { return null; },
    porte: function (oui) { coupe = !!oui; if (coupe) el.pause(); else if (parti) lancer(); },
    fin: finir
  };
})();
