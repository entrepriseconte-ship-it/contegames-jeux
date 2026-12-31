// AéroPistils : Brigade des Nuages — Chargeur d'Assets HD avec cache & zéro erreur silencieuse

const IMAGE_CACHE = new Map();

export function loadImage(src) {
  if (!src) return Promise.resolve(null);
  if (IMAGE_CACHE.has(src)) return IMAGE_CACHE.get(src);
  let p;
  p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    // L'image est décodée AVANT sa première apparition (pas d'à-coup quand un nouvel ennemi entre en scène)
    img.onload = () => {
      const done = () => { p._resolved = img; resolve(img); };
      if (typeof img.decode === 'function') img.decode().then(done, done);
      else done();
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
  IMAGE_CACHE.set(src, p);
  return p;
}

export function getCachedImage(src) {
  const cached = IMAGE_CACHE.get(src);
  if (!cached) {
    loadImage(src);
    return null;
  }
  return cached._resolved || null;
}

export async function preloadCoreSprites() {
  const list = [
    'assets/sprites/plane_corolle01.webp',
    'assets/sprites/plane_zephyr02.webp',
    'assets/sprites/plane_corail03.webp',
    'assets/sprites/plane_chrono04.webp',
    'assets/sprites/plane_zenith05.webp',
    'assets/sprites/enemy_drummer.webp',
    'assets/sprites/enemy_scarab.webp',
    'assets/sprites/enemy_origami.webp',
    'assets/sprites/enemy_dirigible.webp',
    'assets/sprites/enemy_heavy.webp',
    'assets/sprites/enemy_shield.webp',
    'assets/sprites/enemy_dart.webp',
    'assets/sprites/enemy_turret.webp',
    'assets/sprites/prism_fan.webp',
    'assets/sprites/prism_drone.webp',
    'assets/sprites/prism_shield.webp',
    'assets/sprites/prism_beam.webp',
    'assets/sprites/icon_heart_3d.webp',
    'assets/sprites/icon_star_3d.webp',
    'assets/sprites/icon_coin_3d.webp',
    'assets/bg/bg_world_01.webp',
    'assets/ui/boss_bar_frame.webp',
    // cadres sculptés des fenêtres : déjà en mémoire avant la 1re Victoire / Défaite (jamais de fenêtre sans cadre)
    'assets/ui/frame_top.webp',
    'assets/ui/frame_middle.webp',
    'assets/ui/frame_bottom.webp',
    'assets/ui/card_frame_blue.webp',
    'assets/ui/card_frame_gold.webp',
    'assets/ui/btn_mini_pill.webp',
    'assets/ui/btn_primary_gold.webp',
    'assets/ui/btn_secondary_blue.webp',
    'assets/ui/btn_round_medallion.webp',
  ];
  await Promise.all(
    list.map(async (src) => {
      const img = await loadImage(src);
      const p = IMAGE_CACHE.get(src);
      if (p) p._resolved = img;
    })
  );
}

export async function preloadWorldAssets(worldBg, bossSprite) {
  const list = [worldBg, bossSprite].filter(Boolean);
  await Promise.all(
    list.map(async (src) => {
      const img = await loadImage(src);
      const p = IMAGE_CACHE.get(src);
      if (p) p._resolved = img;
    })
  );
}
