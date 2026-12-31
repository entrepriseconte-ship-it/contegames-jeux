/**
 * Domino Club — Riviera 1962
 * 100 Unique Opponents (Riviera & Cuba 1962 regulars & champions).
 * Strictly honest AI profiles — never reads player hand or boneyard!
 * Automatically binds to painted portraits in assets/portraits/opp_001.webp..opp_100.webp
 * via assets/portraits/manifest.json with painted Riviera medallion fallback.
 */

const RAW_OPPONENTS = [
  // 1-5: Iconic GDD regulars
  ['Mireille', 'Nice — Promenade', 'Elle aime fermer le jeu.', 'closing', '#e0533c', '#f7e6c4', '#0f6a6f', 'foulard'],
  ['Jo', 'Port d’Antibes', 'Il compte chaque six dès la deuxième pose.', 'heavyDrop', '#2a7b88', '#f5d28c', '#8c3b2b', 'panama'],
  ['Inès', 'Menton — Garavan', 'Elle garde ses doubles comme un secret.', 'doubleKeeper', '#d66b47', '#fff0cf', '#1b5f5c', 'boucle'],
  ['Lucien', 'Cannes — Le Suquet', 'Calme au soleil, redoutable au blocage.', 'endgameCounter', '#3f6c8a', '#f2dfb8', '#264454', 'lunettes'],
  ['Alba', 'La Havane — Vedado', 'Elle impose son rythme comme un son cubano.', 'tempo', '#cf4b38', '#fae29c', '#135c63', 'fleur'],

  // 6-20: Découverte au soleil
  ['Fernand', 'Villefranche-sur-Mer', 'Toujours un café serré à côté du chevalet.', 'balanced', '#4e7a6d', '#f6e4bc', '#734427', 'beret'],
  ['Colette', 'Beaulieu-sur-Mer', 'Elle lit les hésitations mieux que les cartes.', 'closing', '#d46a6a', '#fff2d8', '#1f6468', 'foulard'],
  ['Mateo', 'Trinidad — Plaza Mayor', 'Sourire radieux, poses rapides et précises.', 'tempo', '#2f7f7a', '#f8d68d', '#9e3e28', 'panama'],
  ['Gaston', 'Cagnes-sur-Mer', 'Il pose ses gros points sans jamais trembler.', 'heavyDrop', '#6d5e48', '#f3e1bc', '#2e575e', 'moustache'],
  ['Solange', 'Saint-Jean-Cap-Ferrat', 'Élégante, patiente, impossible à presser.', 'doubleKeeper', '#c66f53', '#fdf1d2', '#175761', 'lunettes'],
  ['Ramon', 'La Havane — Malecón', 'Un air de guitare et un coup inattendu.', 'tempo', '#b84f34', '#f7da92', '#1d6569', 'panama'],
  ['Yvette', 'Juan-les-Pins', 'Elle adore retourner la manche au dernier tour.', 'endgameCounter', '#cf5f70', '#fcefd5', '#15545c', 'fleur'],
  ['Henri', 'Èze-sur-Mer', 'Chaque domino est posé comme une horloge.', 'balanced', '#4b6c7a', '#f0ddba', '#6e3d28', 'lunettes'],
  ['Carmen', 'Santiago de Cuba', 'Elle garde toujours deux sorties ouvertes.', 'tempo', '#d94d38', '#fbe5a8', '#14585c', 'boucle'],
  ['Marcel', 'Roquebrune-Cap-Martin', 'Vieux loup du port, friand de parties serrées.', 'closing', '#356c73', '#f2dcad', '#7a3c29', 'casquette'],
  ['Odette', 'Vallauris', 'Ses mains légères surprennent en fin de manche.', 'endgameCounter', '#c97b4b', '#fbf0d4', '#1d5d66', 'foulard'],
  ['Ernesto', 'Cienfuegos', 'Il ouvre large puis referme la baie d’un coup.', 'closing', '#2d727c', '#f7d88f', '#8e3824', 'panama'],
  ['Paulette', 'Golfe-Juan', 'Elle adore poser les doubles en plein milieu.', 'doubleKeeper', '#d16550', '#fff0d1', '#185c5d', 'fleur'],
  ['René', 'Sanary-sur-Mer', 'Joue franc-jeu, sans jamais garder un six.', 'heavyDrop', '#557369', '#f3e2be', '#7d4628', 'moustache'],
  ['Lucia', 'Varadero', 'Lumineuse, directe, toujours un coup d’avance.', 'balanced', '#d45a44', '#fce7b2', '#12636b', 'boucle'],

  // 21-40: Les Habitués de la Promenade
  ['Armand', 'Nice — Vieux Port', 'Spécialiste des fins de pioche tendues.', 'endgameCounter', '#3d6378', '#f0dbb5', '#7c3c27', 'casquette'],
  ['Simone', 'Cap d’Antibes', 'Son chapeau de paille cache un œil de lynx.', 'closing', '#ce6b48', '#fdf2d6', '#165f64', 'chapeau'],
  ['Hector', 'La Havane — Vieja', 'Frappe le bois avec panache à chaque pose.', 'heavyDrop', '#b84930', '#f6d58e', '#1c5c63', 'panama'],
  ['Jeannine', 'Saint-Tropez', 'Elle force l’adversaire à piocher encore et encore.', 'closing', '#d65e65', '#fcf0d5', '#155b62', 'lunettes'],
  ['Salvador', 'Matanzas', 'Calcule les bouts comme des mesures de boléro.', 'tempo', '#2c757d', '#f7dc97', '#8f3a26', 'panama'],
  ['Claude', 'Théoule-sur-Mer', 'Rarement pris au dépourvu sur les blancs.', 'balanced', '#54736c', '#f5e4c2', '#703d26', 'lunettes'],
  ['Nadine', 'Saint-Raphaël', 'Elle adore piéger les joueurs pressés.', 'endgameCounter', '#c9684e', '#fef0d3', '#195e65', 'foulard'],
  ['Diego', 'Camagüey', 'Toujours prêt à casser la symétrie de la table.', 'tempo', '#386f7c', '#f6d990', '#963b27', 'moustache'],
  ['Thérèse', 'Fréjus', 'Ses parties se jouent à deux points près.', 'closing', '#c76e60', '#fbf0d6', '#16585f', 'boucle'],
  ['Georges', 'Cassis', 'Ancien pêcheur, expert des coups patients.', 'doubleKeeper', '#3c6b78', '#f2deba', '#7e4129', 'casquette'],
  ['Marisol', 'La Havane — Miramar', 'Double cinq en main, sourire imperturbable.', 'doubleKeeper', '#d9543d', '#fae4a6', '#126067', 'fleur'],
  ['Émile', 'Bandol', 'Il vide ses gros dominos avant le quatrième tour.', 'heavyDrop', '#5e6f56', '#f4e3c0', '#7a4028', 'beret'],
  ['Hélène', 'Bormes-les-Mimosas', 'Douce au premier abord, redoutable au final.', 'endgameCounter', '#d47c48', '#fdf1d4', '#185c63', 'chapeau'],
  ['Orlando', 'Baracoa', 'Il joue vite et ne laisse jamais respirer.', 'tempo', '#2f7873', '#f7db92', '#9b3d28', 'panama'],
  ['Madeleine', 'Hyères-les-Palmiers', 'Elle mémorise chaque série déjà tombée.', 'endgameCounter', '#cc6258', '#fcf0d5', '#155961', 'lunettes'],
  ['Bernard', 'La Ciotat', 'Aime les chaînes longues qui tournent en spirale.', 'balanced', '#466a78', '#f1ddba', '#743e29', 'moustache'],
  ['Elena', 'Santa Clara', 'Son calme désarme les meilleurs habitués.', 'closing', '#d15a4a', '#fae7b4', '#145f66', 'foulard'],
  ['Roger', 'Cavalaire-sur-Mer', 'Un habitué du banc ombragé qui ne rate rien.', 'heavyDrop', '#59746b', '#f3e1bd', '#824127', 'casquette'],
  ['Denise', 'Le Lavandou', 'Elle choisit toujours l’extrémité qui gêne.', 'closing', '#cf6e52', '#fef1d4', '#175a62', 'chapeau'],
  ['Lazaro', 'Pinar del Río', 'Maître des doubles posés au moment exact.', 'doubleKeeper', '#b54c33', '#f7d890', '#1b5f66', 'panama'],

  // 41-60: Soirées Havane-Riviera
  ['Jacqueline', 'Monaco — Le Rocher', 'Élégance 1962 et précision chirurgicale.', 'closing', '#d65548', '#fdf1d5', '#115860', 'lunettes'],
  ['Arturo', 'La Havane — Prado', 'Ne joue jamais deux fois la même ouverture.', 'tempo', '#28717a', '#f8dc95', '#923925', 'panama'],
  ['Maurice', 'Cap-d’Ail', 'Compte les points restants de tête en trois secondes.', 'endgameCounter', '#4c6978', '#f2deba', '#783d26', 'moustache'],
  ['Beatriz', 'Cárdenas', 'Sait exactement quand forcer un blocage.', 'closing', '#d45c44', '#fbe6ae', '#145d64', 'fleur'],
  ['André', 'Sainte-Maxime', 'Il sacrifie un double pour prendre la main.', 'doubleKeeper', '#507268', '#f5e4c0', '#7e4028', 'casquette'],
  ['Lydie', 'Ramatuelle', 'Subtile, imprévisible et toujours courtoise.', 'balanced', '#cf6b60', '#fcf1d6', '#185c63', 'foulard'],
  ['César', 'Bayamo', 'Impose ses cinq et ses six dès le départ.', 'heavyDrop', '#b34b32', '#f7d990', '#1a5d65', 'panama'],
  ['Arlette', 'Grimaud', 'Elle ne laisse jamais un bout facile ouvert.', 'closing', '#ca6d4b', '#fdf1d4', '#165a62', 'chapeau'],
  ['Victor', 'La Seyne-sur-Mer', 'Solide comme le bois de merisier.', 'balanced', '#3e6678', '#f0dcb6', '#7a3f28', 'beret'],
  ['Paloma', 'Sancti Spíritus', 'Fait danser les bouts au gré des musiciens.', 'tempo', '#d9533f', '#fae5ab', '#135f67', 'boucle'],
  ['Gérard', 'Port-Cros', 'Calme insulaire et lecture parfaite de la table.', 'endgameCounter', '#496e74', '#f3e1bd', '#723e27', 'casquette'],
  ['Suzanne', 'Porquerolles', 'Garde toujours une pièce légère pour finir.', 'endgameCounter', '#cf6e58', '#fef0d4', '#175c63', 'chapeau'],
  ['Joaquín', 'Holguín', 'Joue serré dès que la pioche passe sous huit.', 'closing', '#2c747b', '#f7da92', '#8f3a26', 'panama'],
  ['Monique', 'Saint-Paul-de-Vence', 'Regard d’artiste et coups d’une rare finesse.', 'tempo', '#cc6252', '#fcf0d5', '#155961', 'foulard'],
  ['Albert', 'Toulon — Mourillon', 'N’hésite jamais à vider ses gros points tôt.', 'heavyDrop', '#566f66', '#f2dfbc', '#7b4028', 'moustache'],
  ['Rosa', 'Remedios', 'Son jeu est vif, joyeux et redoutablement juste.', 'tempo', '#d95240', '#fbe4a8', '#125e66', 'fleur'],
  ['Louis', 'Biot', 'Patience d’artisan et excellente mémoire.', 'endgameCounter', '#446876', '#f1ddba', '#743d27', 'lunettes'],
  ['Chantal', 'Mougins', 'Elle maîtrise l’art de garder deux doubles en réserve.', 'doubleKeeper', '#c96b54', '#fdf1d4', '#185a62', 'boucle'],
  ['Esteban', 'Gibara', 'Ferme les deux côtés sur le même chiffre.', 'closing', '#2e727c', '#f7d88f', '#943a25', 'panama'],
  ['Édith', 'Nice — Cimiez', 'Joue en silence, gagne avec panache.', 'endgameCounter', '#d25e50', '#fcf0d5', '#145860', 'lunettes'],

  // 61-80: Tournois des Ports
  ['Raoul', 'Marseille — Vallon des Auffes', 'Champion des tournois d’été depuis 1954.', 'closing', '#3a6678', '#f2deba', '#803d26', 'casquette'],
  ['Soledad', 'La Havane — Playa', 'Lit chaque passe comme un livre ouvert.', 'endgameCounter', '#d4513c', '#fae4a6', '#115d65', 'fleur'],
  ['Raymond', 'Cannes — Palm Beach', 'Jamais surpris par une fin de pioche.', 'endgameCounter', '#4c6d75', '#f4e2bf', '#753e28', 'lunettes'],
  ['Valeria', 'Viñales', 'Allie audace cubaine et sang-froid azuréen.', 'tempo', '#cf5c44', '#fbe6ae', '#145f66', 'boucle'],
  ['Francis', 'Antibes — Cap', 'Redoutable sur les blocages à faible total.', 'closing', '#456a78', '#f1ddba', '#7c3f27', 'moustache'],
  ['Nicole', 'Saint-Jean-Cap-Ferrat', 'Elle contrôle les trois et les quatre avec brio.', 'balanced', '#d16752', '#fdf1d4', '#175a62', 'foulard'],
  ['Tomás', 'Guantánamo', 'Pose rapide, pression constante sur la pioche.', 'heavyDrop', '#2a727a', '#f7d990', '#963b26', 'panama'],
  ['Françoise', 'Menton — Vieille Ville', 'Transforme les mauvaises mains en victoires.', 'endgameCounter', '#c8685c', '#fcf0d6', '#165860', 'chapeau'],
  ['Michel', 'Nice — Garibaldi', 'Ne rate jamais une occasion de doubler la mise.', 'doubleKeeper', '#537067', '#f3e1bd', '#7b4028', 'beret'],
  ['Amalia', 'Matanzas — Baie', 'Imperturbable même quand il reste deux pièces.', 'closing', '#d65542', '#fae5ab', '#135e66', 'fleur'],
  ['Serge', 'Villefranche — Citadelle', 'Connaît les 28 dominos sur le bout des doigts.', 'endgameCounter', '#3d6577', '#f0dbb5', '#793e27', 'lunettes'],
  ['Brigitte', 'Saint-Tropez — Ponche', 'Charme solaire et tactique impitoyable.', 'tempo', '#d4614d', '#fdf1d4', '#165c64', 'foulard'],
  ['Fidelio', 'La Havane — Regla', 'Garde toujours la maîtrise du tempo.', 'tempo', '#2c757d', '#f7db93', '#923925', 'panama'],
  ['Danielle', 'Cassis — Calanques', 'Elle bloque la table quand on s’y attend le moins.', 'closing', '#cc6755', '#fcf0d5', '#155961', 'chapeau'],
  ['Yves', 'Cap d’Antibes — Garoupe', 'Pose lourde au début, finale clinique.', 'heavyDrop', '#4d6f6a', '#f3e1be', '#783f28', 'casquette'],
  ['Milagros', 'Trinidad — Casilda', 'Sa défense sur les doubles est légendaire.', 'doubleKeeper', '#d8543f', '#fbe5aa', '#125f67', 'boucle'],
  ['Philippe', 'Èze — Belvédère', 'Joue toujours deux coups devant la table.', 'endgameCounter', '#406678', '#f1ddba', '#733d27', 'lunettes'],
  ['Irène', 'Roquebrune — Village', 'Elle adore les fins de manche à zéro point près.', 'closing', '#ce6a58', '#fdf1d4', '#185b63', 'foulard'],
  ['Ignacio', 'Cienfuegos — Punta Gorda', 'Sourire calme, coups secs et efficaces.', 'heavyDrop', '#2b707a', '#f7d88f', '#953a26', 'panama'],
  ['Martine', 'Beaulieu — Baie des Fourmis', 'Toujours prête à inverser la vapeur.', 'balanced', '#d16450', '#fcf0d5', '#155b62', 'chapeau'],

  // 81-100: Grands Maîtres de l'Été 1962
  ['Octave', 'Nice — Ruhl 1962', 'Vainqueur de trois coupes de la Méditerranée.', 'endgameCounter', '#385f75', '#f2deba', '#7d3b24', 'lunettes'],
  ['Mercedes', 'La Havane — Nacional', 'La grande dame du double-six cubain.', 'closing', '#d64c38', '#fbe4a6', '#105a62', 'fleur'],
  ['Hubert', 'Monaco — Port Hercule', 'Zéro faute de calcul, jamais une pose inutile.', 'endgameCounter', '#456778', '#f3e1be', '#743b26', 'moustache'],
  ['Consuelo', 'Santiago — Enramadas', 'Son jeu de tempo fait vibrer toute la terrasse.', 'tempo', '#cf523e', '#fae5ab', '#125e66', 'boucle'],
  ['Edmond', 'Cannes — Croisette', 'Il devine les séries épuisées en un clin d’œil.', 'closing', '#4a6a73', '#f2dfbc', '#793d27', 'lunettes'],
  ['Viviane', 'Saint-Jean-Cap-Ferrat — Phare', 'Précise, élégante, implacable au blocage.', 'closing', '#d25e4d', '#fdf1d5', '#145860', 'foulard'],
  ['Aurelio', 'La Havane — Vedado Club', 'Connu pour ses fins de manche sans appel.', 'endgameCounter', '#276f78', '#f8dc94', '#943824', 'panama'],
  ['Céleste', 'Menton — Sablettes', 'Garde la tête froide même à 58 contre 58.', 'balanced', '#ce6855', '#fcf0d6', '#165a62', 'chapeau'],
  ['Théodore', 'Antibes — Remparts', 'Maître incontesté des doubles tardifs.', 'doubleKeeper', '#486c68', '#f4e2bf', '#7b3f28', 'beret'],
  ['Dolores', 'Varadero — Club Nautique', 'Pose ses six comme des notes de piano.', 'heavyDrop', '#d7503c', '#fbe4a8', '#115d65', 'fleur'],
  ['Léonard', 'Villefranche — Darse', 'Lit la table mieux que personne sur la côte.', 'endgameCounter', '#3c6376', '#f1ddba', '#763c27', 'casquette'],
  ['Marguerite', 'Saint-Tropez — Citadelle', 'Ferme les deux bouts avec un sourire royal.', 'closing', '#d1614e', '#fdf1d4', '#155961', 'lunettes'],
  ['Rafael', 'Trinidad — Vallée', 'Virtuose du rythme et des coups imprévisibles.', 'tempo', '#2a727a', '#f7da92', '#923925', 'panama'],
  ['Geneviève', 'Cassis — Cap Canaille', 'Ses finales propres font école au club.', 'endgameCounter', '#cc6656', '#fcf0d5', '#165961', 'foulard'],
  ['Benoît', 'Bandol — Île de Bendor', 'Solide, méthodique, presque impossible à bloquer.', 'balanced', '#4e6f6a', '#f3e1be', '#793f28', 'moustache'],
  ['Caridad', 'La Havane — Casino Español', 'Reine des blocages au dernier domino.', 'closing', '#d94d38', '#fae3a5', '#105b63', 'boucle'],
  ['Édouard', 'Nice — Baie des Anges', 'Vétéran de 1962, gentleman et fin stratège.', 'endgameCounter', '#3a6275', '#f2deba', '#7a3c26', 'lunettes'],
  ['Isabella', 'Cienfuegos — Palacio', 'Chaque coup crée une double menace légale.', 'tempo', '#d55540', '#fbe5aa', '#135e66', 'fleur'],
  ['Jean-Baptiste', 'Cap-Ferrat — Grand Hôtel', 'L’avant-dernier obstacle avant la légende.', 'closing', '#416676', '#f3e0bc', '#783c26', 'casquette'],
  ['Don Arturo', 'Riviera — Terrasse Royale 1962', 'Le président du Domino Club : la table ultime.', 'endgameCounter', '#b9442b', '#fae29c', '#0d565e', 'panama'],
];

export const OPPONENTS_100 = RAW_OPPONENTS.map((row, idx) => {
  const id = idx + 1;
  const numStr = String(id).padStart(3, '0');
  // Smooth skill ramp from 0.24 (Mireille #1, welcoming yet real) up to 0.98 (Don Arturo #100)
  const skill = Number((0.24 + (idx / 99) * 0.74).toFixed(3));
  return {
    id,
    code: `opp_${numStr}`,
    name: row[0],
    city: row[1],
    tagline: row[2],
    style: row[3],
    skill,
    portraitPath: `assets/portraits/opp_${numStr}.webp`,
    palette: {
      accent: row[4],
      cream: row[5],
      teal: row[6],
    },
    motif: row[7],
  };
});

export function getOpponentById(id) {
  const idx = Math.max(0, Math.min(OPPONENTS_100.length - 1, (Number(id) || 1) - 1));
  return OPPONENTS_100[idx];
}

let portraitManifestCache = null;

export async function loadPortraitManifest() {
  if (portraitManifestCache) return portraitManifestCache;
  try {
    const res = await fetch('assets/portraits/manifest.json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      portraitManifestCache = data;
      return data;
    }
  } catch {
    // Manifest optional until portraits are dropped in
  }
  portraitManifestCache = { files: {} };
  return portraitManifestCache;
}
