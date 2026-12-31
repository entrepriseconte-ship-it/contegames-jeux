/**
 * Domino Club — Riviera 1962
 * Painted Riviera Medallion Portrait Renderer (fallback when opp_XXX.webp is not yet present)
 * + automatic seamless swap to real painted WebP portraits from assets/portraits/opp_001..100.webp.
 */

const portraitImageCache = new Map();

export function renderOpponentAvatar(containerEl, opponent, portraitManifest = null, size = 'card') {
  if (!containerEl || !opponent) return;

  const filesMap = portraitManifest?.files || {};
  const availArr = Array.isArray(portraitManifest?.available) ? portraitManifest.available : [];
  const manifestHas =
    availArr.includes(opponent.code) ||
    availArr.includes(`${opponent.code}.webp`) ||
    Boolean(filesMap[opponent.code]) ||
    Boolean(filesMap[`${opponent.code}.webp`]) ||
    (Array.isArray(portraitManifest?.portraits) && portraitManifest.portraits.includes(opponent.code));

  // Clear previous
  containerEl.innerHTML = '';

  const fallbackSvg = buildRivieraMedallionSvg(opponent, size);
  containerEl.appendChild(fallbackSvg);

  // Attempt loading real painted WebP (either declared in manifest or proactively tested once)
  const cachedState = portraitImageCache.get(opponent.portraitPath);
  if (cachedState === 'missing' && !manifestHas) return;

  if (cachedState instanceof HTMLImageElement) {
    const img = cachedState.cloneNode();
    img.alt = opponent.name;
    img.className = 'portrait-real-img';
    containerEl.innerHTML = '';
    containerEl.appendChild(img);
    return;
  }

  // Only probe if manifest explicitly lists it OR we haven't probed it yet and we're running over HTTP(S)
  if (manifestHas || cachedState === undefined) {
    const img = new Image();
    img.alt = opponent.name;
    img.className = 'portrait-real-img';
    img.onload = () => {
      portraitImageCache.set(opponent.portraitPath, img);
      if (containerEl.isConnected) {
        containerEl.innerHTML = '';
        containerEl.appendChild(img);
      }
    };
    img.onerror = () => {
      portraitImageCache.set(opponent.portraitPath, 'missing');
    };
    img.src = opponent.portraitPath;
  }
}

/**
 * Generates an upscale vintage Riviera 1962 painted medallion SVG (never crude sticks or cubes!)
 * representing each opponent's unique colors, coastal arch, and signature Riviera/Cuba accessory.
 */
function buildRivieraMedallionSvg(opp, size) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 220 220');
  svg.setAttribute('class', `portrait-medallion-svg portrait-size-${size}`);
  svg.setAttribute('aria-label', opp.name);

  const initials = opp.name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();

  const accent = opp.palette?.accent || '#d94d38';
  const cream = opp.palette?.cream || '#fbf0d4';
  const teal = opp.palette?.teal || '#0e6167';
  const uid = `med_${opp.id}_${Math.floor(Math.random() * 9999)}`;

  // Accessory emblem on top of silhouette
  let accessoryPath = '';
  switch (opp.motif) {
    case 'foulard':
      accessoryPath = `<path d="M62 88 Q110 52 158 88 Q144 68 110 64 Q76 68 62 88 Z" fill="${accent}" stroke="#f6d885" stroke-width="2"/>
        <path d="M142 126 Q162 140 156 162 Q136 152 134 132 Z" fill="${accent}" opacity="0.92"/>`;
      break;
    case 'panama':
      accessoryPath = `<ellipse cx="110" cy="78" rx="52" ry="12" fill="${cream}" stroke="#b88433" stroke-width="2"/>
        <path d="M74 76 Q78 44 110 44 Q142 44 146 76 Z" fill="${cream}" stroke="#b88433" stroke-width="2"/>
        <path d="M76 70 Q110 76 144 70" fill="none" stroke="${accent}" stroke-width="6"/>`;
      break;
    case 'chapeau':
      accessoryPath = `<ellipse cx="110" cy="80" rx="60" ry="13" fill="#f3d48c" stroke="#a66f24" stroke-width="2"/>
        <path d="M78 76 Q84 48 110 48 Q136 48 142 76 Z" fill="#f3d48c"/>
        <path d="M78 72 Q110 78 142 72" fill="none" stroke="${accent}" stroke-width="5"/>`;
      break;
    case 'lunettes':
      accessoryPath = `<rect x="78" y="96" width="26" height="16" rx="7" fill="#182226" stroke="${cream}" stroke-width="2.5"/>
        <rect x="116" y="96" width="26" height="16" rx="7" fill="#182226" stroke="${cream}" stroke-width="2.5"/>
        <line x1="104" y1="103" x2="116" y2="103" stroke="${cream}" stroke-width="2.5"/>`;
      break;
    case 'fleur':
      accessoryPath = `<circle cx="144" cy="80" r="11" fill="${accent}"/>
        <circle cx="152" cy="88" r="9" fill="#f27557"/>
        <circle cx="137" cy="89" r="9" fill="${accent}"/>
        <circle cx="145" cy="86" r="4" fill="#ffe082"/>`;
      break;
    default:
      accessoryPath = `<path d="M76 74 Q110 50 144 74" fill="none" stroke="#f6d885" stroke-width="3" opacity="0.85"/>`;
  }

  svg.innerHTML = `
    <defs>
      <radialGradient id="${uid}_bg" cx="50%" cy="32%" r="70%">
        <stop offset="0%" stop-color="#f7e3b3"/>
        <stop offset="48%" stop-color="${teal}"/>
        <stop offset="100%" stop-color="#07343a"/>
      </radialGradient>
      <linearGradient id="${uid}_gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fff0b5"/>
        <stop offset="45%" stop-color="#d8a243"/>
        <stop offset="100%" stop-color="#875917"/>
      </linearGradient>
      <linearGradient id="${uid}_coat" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${cream}"/>
        <stop offset="100%" stop-color="#d9be8c"/>
      </linearGradient>
    </defs>
    <circle cx="110" cy="110" r="106" fill="url(#${uid}_gold)"/>
    <circle cx="110" cy="110" r="99" fill="url(#${uid}_bg)"/>
    <!-- Sunlit Riviera sea horizon inside medallion -->
    <path d="M16 142 Q110 130 204 142 L204 205 L16 205 Z" fill="#0b4e57" opacity="0.55"/>
    <circle cx="164" cy="54" r="16" fill="#ffe9a6" opacity="0.35"/>
    <!-- Elegant Riviera vintage bust silhouette -->
    <path d="M46 196 Q54 144 110 140 Q166 144 174 196 Z" fill="url(#${uid}_coat)" stroke="#8c5a24" stroke-width="2"/>
    <path d="M88 141 L110 164 L132 141" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="110" cy="102" rx="33" ry="37" fill="#e6b68a" stroke="#9e6a42" stroke-width="1.8"/>
    <path d="M77 95 Q80 62 110 62 Q140 62 143 95 Q134 78 110 77 Q86 78 77 95 Z" fill="#3a2114"/>
    ${accessoryPath}
    <!-- Vintage club number & monogram badge -->
    <rect x="66" y="166" width="88" height="24" rx="12" fill="${teal}" stroke="#f6d885" stroke-width="2"/>
    <text x="110" y="182" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="13" fill="#fff3d1">#${opp.id} • ${initials}</text>
  `;
  return svg;
}
