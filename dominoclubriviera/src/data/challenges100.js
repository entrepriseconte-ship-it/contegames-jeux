/**
 * Domino Club — Riviera 1962
 * 100 Progressive Challenges (5 Riviera Chapters x 20 matches).
 * Each challenge pairs 1 unique opponent (#1..#100) with 1 unique coastal place (#1..#100).
 */

import { OPPONENTS_100 } from './opponents100.js';
import { PLACES_100 } from './places100.js';

export const CHAPTERS = [
  { id: 1, range: [1, 20], key: 'chapter_1', title: 'Terrasses au Soleil', badgeColor: '#d94e34' },
  { id: 2, range: [21, 40], key: 'chapter_2', title: 'Les Habitués de la Promenade', badgeColor: '#127379' },
  { id: 3, range: [41, 60], key: 'chapter_3', title: 'Soirées Havane-Riviera', badgeColor: '#c97a2c' },
  { id: 4, range: [61, 80], key: 'chapter_4', title: 'Tournois des Ports', badgeColor: '#25607c' },
  { id: 5, range: [81, 100], key: 'chapter_5', title: 'Grands Maîtres 1962', badgeColor: '#8e3824' },
];

export const CHALLENGES_100 = OPPONENTS_100.map((opp, idx) => {
  const id = idx + 1;
  const place = PLACES_100[idx];
  const chapterIndex = Math.floor(idx / 20);
  const chapter = CHAPTERS[chapterIndex];
  // Official match target is 60 pts across the club (40 pts gentle intro for #1-5, 60 pts standard #6-100)
  const targetScore = 60;
  return {
    id,
    chapterId: chapter.id,
    chapterTitle: chapter.title,
    opponentId: opp.id,
    placeId: place.id,
    targetScore,
    difficultyTier: chapter.id,
  };
});

export function getChallengeById(id) {
  const idx = Math.max(0, Math.min(CHALLENGES_100.length - 1, (Number(id) || 1) - 1));
  return CHALLENGES_100[idx];
}
