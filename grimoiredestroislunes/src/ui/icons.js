// Icônes SVG d'orfèvrerie (Or & Turquoise) — ZÉRO emoji système plat !

const G_GOLD = `
  <defs>
    <linearGradient id="gGold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fff8d6"/>
      <stop offset="45%" stop-color="#f2c45a"/>
      <stop offset="100%" stop-color="#a86d16"/>
    </linearGradient>
    <linearGradient id="gTeal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9bfff1"/>
      <stop offset="50%" stop-color="#18d8c5"/>
      <stop offset="100%" stop-color="#0b6e75"/>
    </linearGradient>
    <linearGradient id="gRuby" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ff9fb0"/>
      <stop offset="45%" stop-color="#e83256"/>
      <stop offset="100%" stop-color="#7d0b24"/>
    </linearGradient>
  </defs>
`;

export function svgIcon(name, cls = 'ico-svg') {
  const wrap = (body, vb = '0 0 24 24') =>
    `<svg class="${cls}" viewBox="${vb}" fill="none" aria-hidden="true">${G_GOLD}${body}</svg>`;

  switch (name) {
    case 'gear':
      return wrap(`<path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" stroke="url(#gGold)" stroke-width="2" fill="url(#gTeal)" fill-opacity="0.35"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z" stroke="url(#gGold)" stroke-width="1.8" fill="url(#gGold)" fill-opacity="0.22"/>`);
    case 'sound_on':
      return wrap(`<path d="M4 9.5h4l5-4v13l-5-4H4v-5Z" fill="url(#gGold)" stroke="#4c2c05" stroke-width="0.9"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="url(#gGold)" stroke-width="2" stroke-linecap="round"/>`);
    case 'sound_off':
      return wrap(`<path d="M4 9.5h4l5-4v13l-5-4H4v-5Z" fill="url(#gGold)" opacity="0.65"/><path d="M16.5 9l5 6M21.5 9l-5 6" stroke="#ff7c8a" stroke-width="2.2" stroke-linecap="round"/>`);
    case 'music':
      return wrap(`<path d="M9 18V6l10-2v12" stroke="url(#gGold)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="18" r="2.6" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="1.5"/><circle cx="17" cy="16" r="2.6" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="1.5"/>`);
    case 'map':
      return wrap(`<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Z" fill="url(#gGold)" fill-opacity="0.2" stroke="url(#gGold)" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 4v13.5M15 6.5V20" stroke="url(#gGold)" stroke-width="1.4"/><circle cx="15" cy="9.5" r="2.1" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="1"/>`);
    case 'collection':
      return wrap(`<rect x="4" y="5" width="11" height="15" rx="2" fill="#2c1952" stroke="url(#gGold)" stroke-width="1.7"/><rect x="9" y="3" width="11" height="15" rx="2" fill="#182a58" stroke="url(#gGold)" stroke-width="1.7"/><path d="M14.5 7.2 15.6 9.5l2.5.3-1.8 1.7.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.7 2.5-.3 1.1-2.3Z" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="0.9"/>`);
    case 'daily':
      return wrap(`<rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="url(#gGold)" fill-opacity="0.18" stroke="url(#gGold)" stroke-width="1.8"/><path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" stroke="url(#gGold)" stroke-width="1.8" stroke-linecap="round"/><path d="m9 14.8 2.2 2.2 4.3-4.6" stroke="url(#gTeal)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'clock':
      return wrap(`<circle cx="12" cy="12" r="8.5" fill="url(#gTeal)" fill-opacity="0.16" stroke="url(#gGold)" stroke-width="1.9"/><path d="M12 7.5v4.7l3.2 1.9" stroke="url(#gGold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'tries':
      return wrap(`<rect x="4.5" y="5.5" width="10" height="13.5" rx="2" fill="#2a1954" stroke="url(#gGold)" stroke-width="1.6"/><rect x="9.5" y="4" width="10" height="13.5" rx="2" fill="#152b54" stroke="url(#gGold)" stroke-width="1.6"/><circle cx="14.5" cy="10.7" r="2.2" fill="url(#gTeal)"/>`);
    case 'pairs':
      return wrap(`<rect x="3.5" y="5" width="9" height="13" rx="1.8" fill="url(#gTeal)" fill-opacity="0.24" stroke="url(#gGold)" stroke-width="1.6"/><rect x="11.5" y="6" width="9" height="13" rx="1.8" fill="url(#gGold)" fill-opacity="0.22" stroke="url(#gGold)" stroke-width="1.6"/><path d="m14.2 12.6 1.5 1.5 2.8-3.2" stroke="#9bfff1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'pause':
      return wrap(`<rect x="6.5" y="5.5" width="4" height="13" rx="1.4" fill="url(#gGold)" stroke="#3d2102" stroke-width="0.8"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.4" fill="url(#gGold)" stroke="#3d2102" stroke-width="0.8"/>`);
    case 'play':
      return wrap(`<path d="M7 5.2v13.6L18.5 12 7 5.2Z" fill="url(#gGold)" stroke="#3d2102" stroke-width="0.9" stroke-linejoin="round"/>`);
    case 'hint':
      return wrap(`<path d="M9.5 3h5l-1 4.2 3.8 4.4a5.5 5.5 0 1 1-10.6 0l3.8-4.4L9.5 3Z" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="11" cy="13.5" r="1.4" fill="#ffffff" opacity="0.8"/>`);
    case 'shuffle':
      return wrap(`<path d="M16 4h4v4M4 17l5-5M15 6l5-2M16 20h4v-4M4 7l16 13M15 18l5 2" stroke="url(#gGold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'back':
      return wrap(`<path d="M9 7 4 12l5 5" stroke="url(#gGold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 12H15a5 5 0 1 1 0 10h-3" stroke="url(#gGold)" stroke-width="2" stroke-linecap="round"/>`);
    case 'restart':
      return wrap(`<path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.8" stroke="url(#gGold)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 4.5v4.3h4.3" stroke="url(#gGold)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'flame':
      return wrap(`<path d="M12.5 2.8c.4 3.4-2.5 5-2.5 7.8 0 1.4.9 2.6 2.2 2.9 1.6.4 2.8-1 2.7-2.6 2.2 1.7 3.1 4.6 2 7.2-1 2.4-3.7 3.7-6.3 3.2-3.4-.6-5.6-4.1-4.8-7.7.6-2.7 2.8-4.5 4.2-6.5.9-1.2 1.7-2.7 2.5-4.3Z" fill="url(#gGold)" stroke="#682c05" stroke-width="0.9"/>`);
    case 'moon_orb':
      return wrap(`<circle cx="12" cy="12" r="8.5" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="1.6"/><path d="M13.5 6.8a5.4 5.4 0 1 0 4.2 8.7 4.4 4.4 0 1 1-4.2-8.7Z" fill="#fffbe8"/>`);
    case 'lock':
      return wrap(`<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="url(#gGold)" stroke="#3d2102" stroke-width="1"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="url(#gGold)" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="15.2" r="1.7" fill="url(#gTeal)"/>`);
    case 'star':
      return wrap(`<path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9L12 2.8Z" fill="url(#gGold)" stroke="#5b3405" stroke-width="1" stroke-linejoin="round"/>`);
    case 'apps':
      return wrap(`<rect x="3.5" y="3.5" width="7" height="7" rx="1.6" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" fill="url(#gGold)" stroke="#5b3405" stroke-width="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" fill="url(#gGold)" stroke="#5b3405" stroke-width="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" fill="url(#gTeal)" stroke="url(#gGold)" stroke-width="1.4"/>`);
    case 'close':
      return wrap(`<path d="m6 6 12 12M18 6 6 18" stroke="url(#gGold)" stroke-width="2.4" stroke-linecap="round"/>`);
    case 'help':
      return wrap(`<path d="M9.2 9a3 3 0 1 1 4.8 2.4c-.9.7-1.8 1.2-1.8 2.4v.5" stroke="url(#gGold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="18.2" r="1.4" fill="url(#gTeal)"/>`);
    case 'heart':
      return wrap(`<path d="M12 20.6S4.2 15.3 3.2 9.7C2.6 6.4 5 4 7.9 4c1.8 0 3.2 1 4.1 2.3C12.9 5 14.3 4 16.1 4c2.9 0 5.3 2.4 4.7 5.7-1 5.6-8.8 10.9-8.8 10.9Z" fill="url(#gRuby)" stroke="url(#gGold)" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="8.4" cy="8.2" rx="1.6" ry="1" transform="rotate(-28 8.4 8.2)" fill="#fff" opacity="0.55"/>`);
    case 'heart_empty':
      return wrap(`<path d="M12 20.6S4.2 15.3 3.2 9.7C2.6 6.4 5 4 7.9 4c1.8 0 3.2 1 4.1 2.3C12.9 5 14.3 4 16.1 4c2.9 0 5.3 2.4 4.7 5.7-1 5.6-8.8 10.9-8.8 10.9Z" fill="#181b30" fill-opacity="0.72" stroke="url(#gGold)" stroke-opacity="0.45" stroke-width="1.5" stroke-linejoin="round"/>`);
    case 'coin':
      return wrap(`<circle cx="12" cy="12" r="8.8" fill="url(#gGold)" stroke="#5b3405" stroke-width="1.2"/><circle cx="12" cy="12" r="6.3" fill="none" stroke="#fff5cc" stroke-opacity="0.65" stroke-width="1"/><path d="M13.3 8.2a4 4 0 1 0 2.9 6.6 3.3 3.3 0 1 1-2.9-6.6Z" fill="#5b3405" opacity="0.78"/>`);
    case 'gift':
      return wrap(`<rect x="4" y="10" width="16" height="10.5" rx="2" fill="url(#gTeal)" fill-opacity="0.32" stroke="url(#gGold)" stroke-width="1.7"/><rect x="3" y="7" width="18" height="3.8" rx="1.3" fill="url(#gGold)" fill-opacity="0.3" stroke="url(#gGold)" stroke-width="1.6"/><path d="M12 7v13.5" stroke="url(#gGold)" stroke-width="2"/><path d="M12 7c-2.5 0-4.2-1.1-4.2-2.4C7.8 3.5 9 3 10.1 3.6 11.2 4.2 12 5.7 12 7Zm0 0c2.5 0 4.2-1.1 4.2-2.4C16.2 3.5 15 3 13.9 3.6 12.8 4.2 12 5.7 12 7Z" fill="url(#gRuby)" stroke="url(#gGold)" stroke-width="1.2"/>`);
    case 'infinity':
      return wrap(`<path d="M7.5 15.8c-2.2 0-4-1.7-4-3.8s1.8-3.8 4-3.8c2.6 0 4.5 3.8 4.5 3.8s1.9 3.8 4.5 3.8c2.2 0 4-1.7 4-3.8s-1.8-3.8-4-3.8c-2.6 0-4.5 3.8-4.5 3.8s-1.9 3.8-4.5 3.8Z" stroke="url(#gTeal)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`);
    default:
      return wrap(`<circle cx="12" cy="12" r="6" fill="url(#gGold)"/>`);
  }
}
