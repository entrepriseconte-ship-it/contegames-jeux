/**
 * Domino Club — Riviera 1962
 * 100 Unique Coastal Places (Côte d'Azur & Cuba 1962).
 * Supports dynamic painted backgrounds from assets/backgrounds/places/place_001.webp..place_100.webp
 * via assets/backgrounds/places/manifest.json, with curated sunlit/evening painted fallbacks.
 */

const RAW_PLACES = [
  ['Terrasse de Villefranche-sur-Mer', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Quai des Pêcheurs d’Antibes', 'Côte d’Azur', 'morning', 'sailboats'],
  ['Citronneraie de Menton', 'Côte d’Azur', 'noon', 'palms'],
  ['Belvédère du Suquet à Cannes', 'Côte d’Azur', 'golden', 'seagulls'],
  ['Patio du Vedado à La Havane', 'Cuba invité', 'golden', 'garlands'],
  ['Promenade des Anglais — Pavillon Bleu', 'Côte d’Azur', 'noon', 'awning'],
  ['Baie des Fourmis à Beaulieu', 'Côte d’Azur', 'morning', 'sailboats'],
  ['Plaza Mayor de Trinidad', 'Cuba invité', 'golden', 'garlands'],
  ['Terrasse du Cros-de-Cagnes', 'Côte d’Azur', 'noon', 'awning'],
  ['Pointe de Saint-Jean-Cap-Ferrat', 'Côte d’Azur', 'morning', 'sailboats'],
  ['Malecón de La Havane au Couchant', 'Cuba invité', 'sunset', 'lanterns'],
  ['Pinède de Juan-les-Pins', 'Côte d’Azur', 'noon', 'palms'],
  ['Balcon Fleuri d’Èze-sur-Mer', 'Côte d’Azur', 'morning', 'seagulls'],
  ['Balcón de Santiago de Cuba', 'Cuba invité', 'golden', 'garlands'],
  ['Cap Martin sous les Oliviers', 'Côte d’Azur', 'noon', 'palms'],
  ['Place des Potiers à Vallauris', 'Côte d’Azur', 'morning', 'awning'],
  ['Paseo del Prado de Cienfuegos', 'Cuba invité', 'golden', 'lanterns'],
  ['Plage Dorée de Golfe-Juan', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Port Pointu de Sanary-sur-Mer', 'Côte d’Azur', 'morning', 'sailboats'],
  ['Brise Turquoise de Varadero', 'Cuba invité', 'noon', 'palms'],

  ['Vieux Port de Nice — Quai Rauba-Capeù', 'Côte d’Azur', 'golden', 'sailboats'],
  ['Plage de la Garoupe', 'Côte d’Azur', 'noon', 'awning'],
  ['Calle Obispo — La Havane Vieille', 'Cuba invité', 'golden', 'garlands'],
  ['Quai Suffren à Saint-Tropez', 'Côte d’Azur', 'golden', 'sailboats'],
  ['Pont des Poètes à Matanzas', 'Cuba invité', 'morning', 'seagulls'],
  ['Crique Rouge de Théoule-sur-Mer', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Esplanade de Saint-Raphaël', 'Côte d’Azur', 'morning', 'palms'],
  ['Cour aux Tinajones de Camagüey', 'Cuba invité', 'golden', 'lanterns'],
  ['Jardin Romain de Fréjus', 'Côte d’Azur', 'noon', 'palms'],
  ['Petit Port de Cassis', 'Côte d’Azur', 'morning', 'sailboats'],
  ['Terrasse de Miramar', 'Cuba invité', 'sunset', 'garlands'],
  ['Quai d’Honneur de Bandol', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Ruelle des Mimosas à Bormes', 'Côte d’Azur', 'morning', 'awning'],
  ['Baie des Cocotiers de Baracoa', 'Cuba invité', 'noon', 'palms'],
  ['Salins d’Or d’Hyères', 'Côte d’Azur', 'golden', 'seagulls'],
  ['Calanque du Mugel à La Ciotat', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Parc Vidal de Santa Clara', 'Cuba invité', 'golden', 'garlands'],
  ['Baie Calme de Cavalaire', 'Côte d’Azur', 'morning', 'sailboats'],
  ['Sable Fin du Lavandou', 'Côte d’Azur', 'noon', 'awning'],
  ['Vallée Dorée de Pinar del Río', 'Cuba invité', 'golden', 'palms'],

  ['Terrasse du Rocher de Monaco', 'Côte d’Azur', 'sunset', 'lanterns'],
  ['Kiosque du Prado à La Havane', 'Cuba invité', 'twilight', 'garlands'],
  ['Sentier des Douaniers à Cap-d’Ail', 'Côte d’Azur', 'golden', 'seagulls'],
  ['Port Colonial de Cárdenas', 'Cuba invité', 'sunset', 'lanterns'],
  ['Pergola de Sainte-Maxime', 'Côte d’Azur', 'golden', 'awning'],
  ['Place de l’Ormeau à Ramatuelle', 'Côte d’Azur', 'sunset', 'garlands'],
  ['Place de la Révolution de Bayamo', 'Cuba invité', 'twilight', 'lanterns'],
  ['Moulin Blanc de Grimaud', 'Côte d’Azur', 'golden', 'palms'],
  ['Corniche de Tamaris', 'Côte d’Azur', 'sunset', 'sailboats'],
  ['Pont Yayabo de Sancti Spíritus', 'Cuba invité', 'twilight', 'lanterns'],
  ['Crique d’Émeraude de Port-Cros', 'Côte d’Azur', 'golden', 'sailboats'],
  ['Plage d’Argent de Porquerolles', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Colline de la Croix à Holguín', 'Cuba invité', 'sunset', 'garlands'],
  ['Remparts de Saint-Paul-de-Vence', 'Côte d’Azur', 'golden', 'lanterns'],
  ['Anse du Mourillon à Toulon', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Place Martí de Remedios', 'Cuba invité', 'twilight', 'garlands'],
  ['Terrasse des Verriers de Biot', 'Côte d’Azur', 'golden', 'awning'],
  ['Jardin des Parfums de Mougins', 'Côte d’Azur', 'sunset', 'lanterns'],
  ['Baie Blanche de Gibara', 'Cuba invité', 'golden', 'sailboats'],
  ['Colline des Oliviers de Cimiez', 'Côte d’Azur', 'sunset', 'garlands'],

  ['Vallon des Auffes au Crépuscule', 'Côte d’Azur', 'sunset', 'lanterns'],
  ['Club Náutico de Playa', 'Cuba invité', 'sunset', 'sailboats'],
  ['Terrasse du Palm Beach à Cannes', 'Côte d’Azur', 'golden', 'palms'],
  ['Belvédère des Mogotes à Viñales', 'Cuba invité', 'golden', 'seagulls'],
  ['Phare de la Garoupe', 'Côte d’Azur', 'sunset', 'lanterns'],
  ['Port de Plaisance de Saint-Jean', 'Côte d’Azur', 'golden', 'sailboats'],
  ['Terrasse de la Baie de Guantánamo', 'Cuba invité', 'sunset', 'garlands'],
  ['Escaliers Ocre du Vieux Menton', 'Côte d’Azur', 'golden', 'awning'],
  ['Place Garibaldi sous les Arcades', 'Côte d’Azur', 'noon', 'awning'],
  ['Corniche de la Baie de Matanzas', 'Cuba invité', 'sunset', 'sailboats'],
  ['Citadelle de Villefranche', 'Côte d’Azur', 'golden', 'lanterns'],
  ['Plage de la Ponche à Saint-Tropez', 'Côte d’Azur', 'sunset', 'sailboats'],
  ['Embarcadère de Regla', 'Cuba invité', 'twilight', 'lanterns'],
  ['Calanque de Port-Miou', 'Côte d’Azur', 'noon', 'sailboats'],
  ['Crique des Milliardaires au Cap', 'Côte d’Azur', 'golden', 'palms'],
  ['Jetée de Casilda près de Trinidad', 'Cuba invité', 'sunset', 'garlands'],
  ['Jardin Exotique d’Èze', 'Côte d’Azur', 'golden', 'seagulls'],
  ['Terrasse Médiévale de Roquebrune', 'Côte d’Azur', 'sunset', 'lanterns'],
  ['Palacio de Valle à Punta Gorda', 'Cuba invité', 'twilight', 'garlands'],
  ['Rotonde de Beaulieu-sur-Mer', 'Côte d’Azur', 'sunset', 'lanterns'],

  ['Terrasse du Ruhl — Nice 1962', 'Côte d’Azur', 'sunset', 'garlands'],
  ['Jardins de l’Hôtel Nacional', 'Cuba invité', 'twilight', 'garlands'],
  ['Quai Albert Ier — Port Hercule', 'Côte d’Azur', 'twilight', 'lanterns'],
  ['Rue Enramadas — Santiago de Cuba', 'Cuba invité', 'sunset', 'garlands'],
  ['Grande Croisette aux Bougainvilliers', 'Côte d’Azur', 'golden', 'palms'],
  ['Phare Blanc du Cap-Ferrat', 'Côte d’Azur', 'sunset', 'lanterns'],
  ['Salon d’Été du Vedado Club', 'Cuba invité', 'twilight', 'garlands'],
  ['Esplanade des Sablettes à Menton', 'Côte d’Azur', 'golden', 'sailboats'],
  ['Remparts du Vieil Antibes', 'Côte d’Azur', 'sunset', 'lanterns'],
  ['Pointe Hicacos de Varadero', 'Cuba invité', 'golden', 'palms'],
  ['La Darse Royale de Villefranche', 'Côte d’Azur', 'sunset', 'sailboats'],
  ['Bastion de la Citadelle Tropézienne', 'Côte d’Azur', 'twilight', 'lanterns'],
  ['Vallée de los Ingenios — Belvédère', 'Cuba invité', 'golden', 'palms'],
  ['Falaise Dorée du Cap Canaille', 'Côte d’Azur', 'sunset', 'seagulls'],
  ['Terrasse de l’Île de Bendor', 'Côte d’Azur', 'golden', 'sailboats'],
  ['Patio Royal de La Havane', 'Cuba invité', 'twilight', 'garlands'],
  ['Belvédère de la Baie des Anges', 'Côte d’Azur', 'sunset', 'garlands'],
  ['Terrasse Bleue de Cienfuegos', 'Cuba invité', 'twilight', 'lanterns'],
  ['Grand Hôtel du Cap-Ferrat 1962', 'Côte d’Azur', 'twilight', 'garlands'],
  ['Terrasse Royale du Domino Club 1962', 'Riviera & Cuba', 'twilight', 'garlands'],
];

const MOOD_PRESETS = {
  morning: {
    baseFallback: 'assets/backgrounds/bg_accueil.webp',
    tint: 'rgba(130, 212, 232, 0.14)',
    skyTop: '#2a9fd6',
    skyMid: '#78d2ea',
    sea: '#0e8599',
    glow: 'rgba(255, 245, 210, 0.45)',
    label: 'Matin lumineux',
  },
  noon: {
    baseFallback: 'assets/backgrounds/bg_accueil.webp',
    tint: 'rgba(255, 224, 150, 0.08)',
    skyTop: '#198bd1',
    skyMid: '#68c5eb',
    sea: '#0b7892',
    glow: 'rgba(255, 244, 198, 0.5)',
    label: 'Soleil d’azur',
  },
  golden: {
    baseFallback: 'assets/backgrounds/bg_accueil.webp',
    tint: 'rgba(235, 146, 52, 0.22)',
    skyTop: '#d67c3b',
    skyMid: '#f2be72',
    sea: '#0f6a7d',
    glow: 'rgba(255, 210, 125, 0.6)',
    label: 'Heure dorée',
  },
  sunset: {
    baseFallback: 'assets/backgrounds/bg_soiree.webp',
    tint: 'rgba(230, 108, 72, 0.16)',
    skyTop: '#6c3e6f',
    skyMid: '#e8835a',
    sea: '#194d6b',
    glow: 'rgba(255, 185, 105, 0.72)',
    label: 'Coucher de soleil',
  },
  twilight: {
    baseFallback: 'assets/backgrounds/bg_soiree.webp',
    tint: 'rgba(25, 58, 92, 0.22)',
    skyTop: '#1f3761',
    skyMid: '#8a526e',
    sea: '#0f3954',
    glow: 'rgba(255, 208, 120, 0.85)',
    label: 'Soirée aux guirlandes',
  },
};

export const PLACES_100 = RAW_PLACES.map((row, idx) => {
  const id = idx + 1;
  const numStr = String(id).padStart(3, '0');
  const mood = MOOD_PRESETS[row[2]] || MOOD_PRESETS.noon;
  return {
    id,
    code: `place_${numStr}`,
    name: row[0],
    region: row[1],
    timeOfDay: row[2],
    ambientTag: row[3],
    imagePath: `assets/backgrounds/places/place_${numStr}.webp`,
    fallbackImage: mood.baseFallback,
    mood,
  };
});

export function getPlaceById(id) {
  const idx = Math.max(0, Math.min(PLACES_100.length - 1, (Number(id) || 1) - 1));
  return PLACES_100[idx];
}

let placeManifestCache = null;

export async function loadPlaceManifest() {
  if (placeManifestCache) return placeManifestCache;
  try {
    const res = await fetch('assets/backgrounds/places/manifest.json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      placeManifestCache = data;
      return data;
    }
  } catch {
    // Manifest optional until painted places are dropped in
  }
  placeManifestCache = { files: {} };
  return placeManifestCache;
}
