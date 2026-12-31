// La version navigateur ne sollicite pas d’avis sur les boutiques.
export function createStoreReview() {
  return { getState: () => ({ wins: 0 }), async recordVictory() {} };
}
