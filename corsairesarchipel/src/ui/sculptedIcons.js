// Les Corsaires de l'Archipel — Miniatures SVG Sculptées Colorées (Chantier Naval, Équipage, Apparences, Playlist)
// Zéro boîte plate 1px : médaillons en laiton biseauté avec dégradés métalliques et illustrations riches.

function wrapMedallion(bgTop, bgBot, ringAccent, innerSvg) {
  return `
    <div class="sculpt-icon-medallion" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g_${ringAccent}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff0ad"/>
            <stop offset="45%" stop-color="#d89d32"/>
            <stop offset="100%" stop-color="#6e430b"/>
          </linearGradient>
          <radialGradient id="b_${ringAccent}" cx="38%" cy="28%" r="72%">
            <stop offset="0%" stop-color="${bgTop}"/>
            <stop offset="100%" stop-color="${bgBot}"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#g_${ringAccent})" stroke="#2a1604" stroke-width="2"/>
        <circle cx="32" cy="32" r="25.5" fill="url(#b_${ringAccent})" stroke="#f7cf6c" stroke-width="1.3"/>
        <ellipse cx="26" cy="17" rx="13" ry="6" fill="rgba(255,255,255,0.16)"/>
        ${innerSvg}
      </svg>
    </div>
  `;
}

export function getUpgradeIconSvg(key) {
  switch (key) {
    case 'cannons':
      return wrapMedallion('#3c2416', '#160d09', 'upg_can', `
        <!-- Étincelle de poudre -->
        <polygon points="50,18 55,13 53,21 59,23 52,26 54,32 48,26 44,29 46,23" fill="#ffcf4a" stroke="#ff6c1a" stroke-width="1"/>
        <!-- Affût bois -->
        <rect x="14" y="34" width="24" height="10" rx="2.5" fill="#7c471f" stroke="#2c1404" stroke-width="1.5"/>
        <!-- Fût canon bronze/or -->
        <path d="M14,29 L46,21 L48,28 L17,37 Z" fill="#4e443d" stroke="#181310" stroke-width="1.5"/>
        <path d="M16,30 L45,22.5" stroke="#c8a878" stroke-width="2" opacity="0.7"/>
        <ellipse cx="47" cy="24.5" rx="2.4" ry="4.4" transform="rotate(-14 47 24.5)" fill="#e8b33c" stroke="#452704" stroke-width="1.2"/>
        <circle cx="15" cy="33" r="3.4" fill="#d99f2c" stroke="#3a2004" stroke-width="1.2"/>
        <!-- Roues bois cerclées fer -->
        <circle cx="20" cy="45" r="5.5" fill="#5e3212" stroke="#1f0f05" stroke-width="1.8"/>
        <circle cx="20" cy="45" r="2" fill="#e0ab3c"/>
        <circle cx="34" cy="45" r="5.5" fill="#5e3212" stroke="#1f0f05" stroke-width="1.8"/>
        <circle cx="34" cy="45" r="2" fill="#e0ab3c"/>
      `);
    case 'hull':
      return wrapMedallion('#1f3b54', '#0b1929', 'upg_hull', `
        <!-- Écu blindé bois chêne & bandes de fer rivetées -->
        <path d="M32,12 L50,18 L48,37 C46,46 39,51 32,54 C25,51 18,46 16,37 L14,18 Z" fill="#8b5324" stroke="#241204" stroke-width="2"/>
        <path d="M22,16 L22,45 M32,13 L32,52 M42,16 L42,45" stroke="#4d280c" stroke-width="1.5"/>
        <!-- Bandes blindage acier/fer -->
        <path d="M15,24 L49,24 L48.5,30 L15.5,30 Z" fill="#5e7082" stroke="#1b2633" stroke-width="1.3"/>
        <path d="M17,37 L47,37 L45.5,42 L18.5,42 Z" fill="#5e7082" stroke="#1b2633" stroke-width="1.3"/>
        <!-- Bordure laiton & rivets dorés -->
        <path d="M32,12 L50,18 L48,37 C46,46 39,51 32,54 C25,51 18,46 16,37 L14,18 Z" fill="none" stroke="#f2c453" stroke-width="2.2"/>
        <circle cx="22" cy="27" r="1.6" fill="#ffe694"/>
        <circle cx="32" cy="27" r="1.8" fill="#ffe694"/>
        <circle cx="42" cy="27" r="1.6" fill="#ffe694"/>
        <circle cx="25" cy="39.5" r="1.5" fill="#ffe694"/>
        <circle cx="39" cy="39.5" r="1.5" fill="#ffe694"/>
      `);
    case 'sails':
      return wrapMedallion('#196c87', '#0a2940', 'upg_sail', `
        <!-- Souffle du vent turquoise -->
        <path d="M11,26 Q18,22 24,25" fill="none" stroke="#8ff2ff" stroke-width="2" stroke-linecap="round"/>
        <path d="M10,36 Q17,33 23,36" fill="none" stroke="#8ff2ff" stroke-width="2" stroke-linecap="round"/>
        <!-- Mât & vergues -->
        <rect x="30.5" y="13" width="3" height="39" rx="1" fill="#5c3312" stroke="#241104" stroke-width="1"/>
        <rect x="17" y="17" width="30" height="3" rx="1.2" fill="#703e16" stroke="#241104" stroke-width="1"/>
        <!-- Voile gonflée crème & dorée -->
        <path d="M20,20 Q36,18 46,20 Q53,33 45,45 Q33,43 20,45 Q27,33 20,20 Z" fill="#f9ecc8" stroke="#8a5f24" stroke-width="1.6"/>
        <path d="M26,21 Q32,33 26,44 M36,20 Q43,33 36,44" fill="none" stroke="#c99c4e" stroke-width="1.2" stroke-dasharray="3,2"/>
        <!-- Étoile dorée sur la voile -->
        <polygon points="35,27 37,31 41,32 37,34 35,38 33,34 29,32 33,31" fill="#d9941e"/>
      `);
    case 'rudder':
    default:
      return wrapMedallion('#2f2a4a', '#101428', 'upg_rud', `
        <!-- Poignées & rayons roue de gouvernail or/acajou -->
        <g stroke="#e8b23c" stroke-width="3" stroke-linecap="round">
          <line x1="32" y1="11" x2="32" y2="53"/>
          <line x1="11" y1="32" x2="53" y2="32"/>
          <line x1="17" y1="17" x2="47" y2="47"/>
          <line x1="47" y1="17" x2="17" y2="47"/>
        </g>
        <circle cx="32" cy="32" r="14.5" fill="none" stroke="#8c4f1d" stroke-width="5.5"/>
        <circle cx="32" cy="32" r="14.5" fill="none" stroke="#ffd86e" stroke-width="1.4"/>
        <circle cx="32" cy="32" r="5.5" fill="#f7c84d" stroke="#3b1e05" stroke-width="1.6"/>
        <circle cx="32" cy="32" r="2.1" fill="#6b3808"/>
      `);
  }
}

export function getCrewIconSvg(id) {
  switch (id) {
    case 'quartermaster':
      return wrapMedallion('#6b4714', '#261705', 'cr_qm', `
        <!-- Sablier de cadence & bicorne doré -->
        <path d="M21,15 L43,15 L43,19 L35,31 L43,45 L43,49 L21,49 L21,45 L29,31 L21,19 Z" fill="#17324d" stroke="#f5c654" stroke-width="2"/>
        <polygon points="24,18 40,18 32,29" fill="#ffd866"/>
        <polygon points="26,46 38,46 32,36" fill="#f2a92c"/>
        <line x1="32" y1="29" x2="32" y2="38" stroke="#ffe58c" stroke-width="2"/>
        <rect x="18" y="13" width="28" height="4" rx="1.5" fill="#e8b038" stroke="#3a1e04" stroke-width="1.2"/>
        <rect x="18" y="47" width="28" height="4" rx="1.5" fill="#e8b038" stroke="#3a1e04" stroke-width="1.2"/>
      `);
    case 'carpenter':
      return wrapMedallion('#1d6850', '#0b2b22', 'cr_carp', `
        <!-- Marteau de charpentier & planche chêne croisés -->
        <rect x="14" y="34" width="36" height="10" rx="2" transform="rotate(-14 32 39)" fill="#9c612c" stroke="#2d1605" stroke-width="1.5"/>
        <rect x="29" y="22" width="6" height="28" rx="2" transform="rotate(34 32 36)" fill="#c9853b" stroke="#2e1604" stroke-width="1.5"/>
        <path d="M22,16 L43,23 L40,31 L19,24 Z" fill="#9fb2c2" stroke="#1b2630" stroke-width="1.6"/>
        <circle cx="32" cy="24" r="2.2" fill="#ffe180"/>
      `);
    case 'navigator':
      return wrapMedallion('#1a5c8a', '#0a223b', 'cr_nav', `
        <!-- Rose des vents dorée & azur -->
        <circle cx="32" cy="32" r="19" fill="#0d2640" stroke="#f2c453" stroke-width="2"/>
        <polygon points="32,12 36,28 52,32 36,36 32,52 28,36 12,32 28,28" fill="#ffd966" stroke="#422304" stroke-width="1.3"/>
        <polygon points="32,12 36,28 32,32" fill="#ff5436"/>
        <circle cx="32" cy="32" r="4" fill="#ffffff" stroke="#3a1f05" stroke-width="1.4"/>
      `);
    case 'mastergunner':
      return wrapMedallion('#7c221b', '#2b0908', 'cr_gun', `
        <!-- Boulet enflammé & mèche d'or -->
        <path d="M36,15 Q45,10 49,17 Q42,20 44,26" fill="none" stroke="#ffcf4a" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="48,14 53,11 51,17 55,20 49,21 47,25 45,19" fill="#ffea78" stroke="#ff661a" stroke-width="1"/>
        <circle cx="29" cy="35" r="14" fill="#2c313a" stroke="#101217" stroke-width="2"/>
        <ellipse cx="24" cy="29" rx="4.5" ry="3" transform="rotate(-25 24 29)" fill="rgba(255,255,255,0.34)"/>
        <rect x="33" y="19" width="7" height="6" rx="1.5" transform="rotate(35 36 22)" fill="#d69c2c" stroke="#3a1f05" stroke-width="1.2"/>
      `);
    case 'lookout':
    default:
      return wrapMedallion('#542d7c', '#1c0d30', 'cr_look', `
        <!-- Longue-vue en laiton & étoile d'horizon -->
        <polygon points="47,15 49,20 54,21 49,23 47,28 45,23 40,21 45,20" fill="#ffe680"/>
        <g transform="rotate(-32 32 34)">
          <rect x="13" y="30" width="12" height="8" rx="1.5" fill="#7d4a1e" stroke="#261204" stroke-width="1.4"/>
          <rect x="24" y="28.5" width="13" height="11" rx="1.5" fill="#e5af38" stroke="#381d04" stroke-width="1.4"/>
          <rect x="36" y="27" width="13" height="14" rx="2" fill="#f7ce5c" stroke="#381d04" stroke-width="1.4"/>
          <ellipse cx="49" cy="34" rx="2.2" ry="6.2" fill="#7ee8ff" stroke="#19445c" stroke-width="1.2"/>
        </g>
      `);
  }
}

export function getSkinIconSvg(tab, skin) {
  const uid = `${tab}_${skin.id}`.replace(/[^a-z0-9_]/gi, '');
  if (tab === 'hulls') {
    return wrapMedallion('#163856', '#091829', uid, `
      <path d="M12,35 L52,35 L46,46 L18,46 Z" fill="${skin.hullColor}" stroke="#120a04" stroke-width="1.6"/>
      <path d="M14,35 L50,35 L48.5,39.5 L15.5,39.5 Z" fill="${skin.stripeColor}"/>
      <line x1="13" y1="34.5" x2="51" y2="34.5" stroke="${skin.trimColor}" stroke-width="2.4"/>
      <rect x="30.5" y="16" width="3" height="19" fill="#5b3416"/>
      <path d="M21,18 L43,18 Q47,26 42,32 L22,32 Q26,25 21,18 Z" fill="#f3e4bf" stroke="#7c5624" stroke-width="1.2"/>
    `);
  }
  if (tab === 'sails') {
    return wrapMedallion('#184868', '#0a1f33', uid, `
      <rect x="30.5" y="12" width="3" height="40" fill="#5e3415"/>
      <rect x="16" y="16" width="32" height="3" rx="1" fill="#754119"/>
      <path d="M19,19 Q34,17 46,19 Q52,33 45,45 Q32,43 19,45 Q26,33 19,19 Z" fill="${skin.sailColor}" stroke="#241508" stroke-width="1.5"/>
      <polygon points="34,25 38,32 34,39 30,32" fill="${skin.emblemColor}"/>
      <line x1="27" y1="26" x2="41" y2="38" stroke="${skin.emblemColor}" stroke-width="2.2"/>
      <line x1="41" y1="26" x2="27" y2="38" stroke="${skin.emblemColor}" stroke-width="2.2"/>
    `);
  }
  return wrapMedallion('#1c334d', '#091421', uid, `
    <rect x="17" y="13" width="3.5" height="39" rx="1" fill="#d9a130" stroke="#361c04" stroke-width="1"/>
    <path d="M20.5,17 C29,14 38,21 48,18 L48,37 C38,40 29,33 20.5,36 Z" fill="${skin.flagColor}" stroke="#f2c453" stroke-width="1.4"/>
    <polygon points="34,21 37,27 34,33 31,27" fill="${skin.symbolColor}"/>
  `);
}
