// Le Bracelet de Jade — Chargeur d'images HD avec cache mémoire
const cache = new Map();

export function loadImage(src) {
  if (!src) return Promise.resolve(null);
  if (cache.has(src)) return cache.get(src);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  cache.set(src, p);
  return p;
}

export function getLoadedImage(src) {
  const p = cache.get(src);
  if (!p) return null;
  return p._img || null;
}

const syncCache = new Map();

export function preloadImages(list) {
  return Promise.all(list.map((src) => {
    if (syncCache.has(src)) return Promise.resolve(syncCache.get(src));
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        syncCache.set(src, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }));
}

export function getImageSync(src) {
  return syncCache.get(src) || null;
}

export const CORE_ASSETS = [
  'assets/branding/logo_bracelet_de_jade.webp',
  'assets/bg/bg_title_hero.webp',
  'assets/bg/bg_world_map.webp',
  'assets/bg/bg_w1_a.webp',
  'assets/ui/icon_leaf_calm.webp',
  'assets/ui/icon_star_jade.webp',
  'assets/ui/pin_badge_ivory.webp',
  'assets/ui/world_medallion_ring.webp',
  'assets/ui/world_stone_banner.webp',
  'assets/ui/bracelet_card_frame.webp',
  'assets/ui/map_pearl_gold.webp',
  'assets/ui/map_pearl_jade.webp',
  'assets/ui/map_pearl_stone.webp',
  'assets/sprites/fauna_monkey.webp',
  'assets/sprites/fauna_frog.webp',
  'assets/sprites/fauna_toucan.webp',
  'assets/sprites/fauna_butterfly.webp',
  'assets/sprites/bracelet_jade.webp',
  'assets/sprites/bracelet_turquoise.webp',
  'assets/sprites/bracelet_amber.webp',
  'assets/sprites/bracelet_obsidian.webp',
  'assets/sprites/snake_body_scales.webp',
  'assets/sprites/snake_head.webp',
  'assets/sprites/snake_tail.webp',
];
