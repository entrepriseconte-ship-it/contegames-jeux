/**
 * Domino Club — Riviera 1962
 * "Le Dernier Domino" — Curated Daily Endgame Puzzles.
 * Every single puzzle is mathematically proven by src/engine/puzzleSolver.js
 * against ALL legal opponent responses (empty boneyard, zero luck).
 */

import { makeTile } from '../engine/puzzleSolver.js';

function buildChain(pairs) {
  return pairs.map(([l, r], idx) => {
    const t = makeTile(l, r);
    return {
      id: t.id,
      a: t.a,
      b: t.b,
      leftVal: l,
      rightVal: r,
      isDouble: l === r,
      owner: idx % 2 === 0 ? 'opponent' : 'player',
      moveIndex: idx + 1,
    };
  });
}

export const DAILY_PUZZLES = [
  {
    id: 1,
    title: 'La Terrasse de Nice',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 1,
    placeId: 1,
    // Open ends: 6 (left) and 0 (right) — matches mockup 03!
    // Board: [6|1]-[1|3]-[3|0]
    // Player: [0|5], [5|6]  vs Opponent: [6|4], [4|2]
    // Trap: [5|6] on left opens 5 (opponent can't play 5 or 0 -> pass -> player plays [0|5] wait let's check!)
    // Actually if player plays [0|5] on right -> ends 6 and 5 -> opponent plays [6|4] on left -> ends 4 and 5 -> player stuck with [5|6] (plays 5->6) -> opponent plays [4|2] -> wait!
    // Let's craft crisp exact trap:
    // Board: [6|1]-[1|3]-[3|0] -> ends 6 and 0
    // Player: [0|5], [6|2]  vs Opponent: [5|4], [4|3]
    // Wait: if Player plays [0|5] on right (ends 6,5) -> Opponent plays [5|4] (ends 6,4) -> Player plays [6|2] -> wins! Wait that's too easy.
    // Let's make [0|5] on right LOSE and [6|0] or [6|5] WIN:
    // Board: [6|1]-[1|3]-[3|0] -> ends 6, 0.
    // Player: [0|5], [5|6] ; Opponent: [6|4], [0|4]
    // If Player plays [0|5] on right -> ends (6, 5) -> Opponent plays [6|4] on left -> ends (4, 5) -> Player plays [5|6] on right -> Player empties hand! Wait both win if 2 tiles?
    // When does a 2-tile player hand have 1 WIN and 1 LOSS?
    // When opponent has 1 tile that can win IMMEDIATELY if you open its number, OR blocks your 2nd tile!
    // Example: Opponent has [5|5], [4|4] (wait 2 tiles) or Opponent has 1 tile [5|2]!
    // Board: [6|1]-[1|3]-[3|0] -> ends 6, 0.
    // Player: [0|5], [6|2] ; Opponent: [5|2] (1 tile! 7 pips).
    // If Player plays [0|5] on right -> ends (6, 5) -> Opponent immediately plays [5|2] and WINS by emptying hand!
    // If Player plays [6|2] on left -> ends (2, 0) -> Opponent plays [5|2] on left -> ends (5, 0) -> wait opponent emptied hand!
    // So Opponent needs a tile that ONLY matches the BAD move's new end!
    // Board: [6|1]-[1|3]-[3|0] -> ends 6, 0.
    // Player: [0|5], [6|5] ; Opponent: [4|5] — no, both open 5!
    // Board: [6|1]-[1|3]-[3|0] -> ends 6, 0.
    // Player: [0|5], [5|2] ; Opponent: [6|4], [2|4]
    // Wait: Player can only play [0|5] on right (1 move). We want TWO legal first moves!
    // Two legal moves: Player holds [0|4] and [6|2], Opponent holds [4|1] (1 tile!).
    // If Player plays [0|4] on right -> ends (6, 4) -> Opponent plays [4|1] and empties hand -> PLAYER LOSES!
    // If Player plays [6|2] on left -> ends (2, 0) -> Opponent CANNOT play [4|1] -> PASS -> Player plays [0|4] and WINS!
    chain: buildChain([[6, 1], [1, 3], [3, 0]]),
    playerHand: [[0, 4], [6, 2]],
    opponentHand: [[4, 1]],
    hint: 'Ne donne surtout pas un 4 à Mireille : elle n’a plus qu’une seule pièce !',
    explanation: 'En jouant d’abord le 6-2 à gauche, tu prives Mireille du 4 dont elle avait besoin pour finir, puis tu conclues sur le 0.',
  },
  {
    id: 2,
    title: 'Le Coup du Double',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 2,
    placeId: 2,
    // Board: [5|2]-[2|4]-[4|1] -> ends 5, 1
    // Player: [5|5], [1|3] ; Opponent: [3|6] (1 tile)
    // Play [1|3] -> ends (5, 3) -> Opponent plays [3|6] -> LOSS.
    // Play [5|5] -> ends (5, 1) -> Opponent PASS -> Player plays [1|3] -> WIN!
    chain: buildChain([[5, 2], [2, 4], [4, 1]]),
    playerHand: [[5, 5], [1, 3]],
    opponentHand: [[3, 6]],
    hint: 'Garde la sortie du 3 pour le tout dernier coup.',
    explanation: 'Poser le double 5 en premier conserve les extrémités 5 et 1, empêchant Jo de sortir son 3-6.',
  },
  {
    id: 3,
    title: 'La Fermeture d’Inès',
    goalKey: 'puzzle_goal_block',
    goalText: 'Ferme la table et gagne au blocage',
    maxMoves: 2,
    opponentId: 3,
    placeId: 3,
    // Board: [4|2]-[2|6]-[6|3] -> ends 4, 3
    // Player: [4|1] (5 pips), [3|0] (3 pips) ; Opponent: [1|5] (6 pips), [5|6] (11 pips)
    // Wait: if Player plays [3|0] -> ends (4, 0) -> Opponent cannot play -> PASS -> Player plays [4|1] -> empties hand & WINS!
    // What if Opponent has [0|6] (6 pips)?
    // Let's make a true BLOCK win:
    // Board: [4|2]-[2|6]-[6|3] -> ends 4, 3
    // Player: [4|3], [0|1] (1 pip) ; Opponent: [3|5] (8 pips), [5|5] (10 pips)
    // Two legal moves for [4|3]: on LEFT (4) -> ends (3, 3) -> Opponent plays [3|5] -> ends (5, 3) -> Player PASS -> Opponent plays [5|5] -> LOSS!
    // On RIGHT (3) -> ends (4, 4) -> Opponent CANNOT play -> PASS -> Player PASS -> BLOCKED! Player 1 pip < Opponent 18 pips -> WIN!
    chain: buildChain([[4, 2], [2, 6], [6, 3]]),
    playerHand: [[3, 4], [0, 1]],
    opponentHand: [[3, 5], [5, 5]],
    hint: 'Tu peux poser le 3-4 sur deux côtés : choisis celui qui referme la table sur le 4.',
    explanation: 'En posant 3-4 à droite, les deux extrémités deviennent 4 : Inès est bloquée avec 18 points contre ton unique point.',
  },
  {
    id: 4,
    title: 'Soleil sur le Suquet',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 4,
    placeId: 4,
    // Board: [2|5]-[5|6]-[6|4] -> ends 2, 4
    // Player: [2|3], [4|0] ; Opponent: [0|6] (1 tile)
    // Play [4|0] -> ends (2,0) -> Opponent plays [0|6] -> LOSS.
    // Play [2|3] -> ends (3,4) -> Opponent PASS -> Player plays [4|0] -> WIN!
    chain: buildChain([[2, 5], [5, 6], [6, 4]]),
    playerHand: [[2, 3], [0, 4]],
    opponentHand: [[0, 6]],
    hint: 'Lucien attend un blanc pour vider sa main.',
    explanation: 'Commencer par le 2-3 à gauche empêche Lucien de poser son 0-6 et te laisse finir tranquillement sur le 4.',
  },
  {
    id: 5,
    title: 'Tempo de La Havane',
    goalKey: 'puzzle_goal_3',
    goalText: 'Gagne en trois poses',
    maxMoves: 3,
    opponentId: 5,
    placeId: 5,
    // Board: [3|1]-[1|5]-[5|2] -> ends 3, 2
    // Player: [3|6], [6|4], [2|0] ; Opponent: [0|4] (1 tile)
    // If Player plays [2|0] -> ends (3,0) -> Opponent plays [0|4] -> LOSS.
    // If Player plays [3|6] -> ends (6,2) -> Opponent PASS -> Player plays [6|4] -> ends (4,2) -> Opponent plays [0|4] -> LOSS!
    // Wait: Player must play [3|6] (opp pass), then [2|0] -> opp plays [0|4] -> LOSS too!
    // Let's make [3|6] -> opp pass -> [6|4] -> opp plays [4|something] lose, whereas [2|0] loses immediately, and [3|6] then [6|0] wins!
    // Board: [3|1]-[1|5]-[5|2] -> ends 3, 2
    // Player: [3|6], [6|2], [2|4] ; Opponent: [4|5] (1 tile)
    // Play [2|4] on right -> ends (3,4) -> Opponent plays [4|5] -> LOSS!
    // Play [3|6] on left -> ends (6,2) -> Opponent PASS -> Player plays [6|2] on left -> ends (2,2) -> Opponent PASS -> Player plays [2|4] -> WIN!
    chain: buildChain([[3, 1], [1, 5], [5, 2]]),
    playerHand: [[3, 6], [2, 6], [2, 4]],
    opponentHand: [[4, 5]],
    hint: 'N’ouvre surtout pas le 4 avant ton tout dernier domino.',
    explanation: 'En enchaînant 3-6 puis 6-2 à gauche, tu gardes le 4 verrouillé jusqu’à la pose finale victorieuse.',
  },
  {
    id: 6,
    title: 'Les Deux Bouts du Port',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 6,
    placeId: 6,
    // Board: [6|3]-[3|5]-[5|6] -> ends 6, 6!
    // Player: [6|1], [1|2] ; Opponent: [6|4] (1 tile)
    // Wait both ends are 6, only 1 tile playable. Let's make ends 6 and 2!
    // Board: [6|3]-[3|5]-[5|2] -> ends 6, 2
    // Player: [6|2], [2|0] ; Opponent: [6|4], [4|1] (2 tiles)
    // Wait if Player plays [6|2] on LEFT -> ends (2, 2) -> Opponent cannot play [6|4] or [4|1] -> PASS -> Player plays [2|0] -> WIN!
    // If Player plays [6|2] on RIGHT -> ends (6, 6) -> Opponent plays [6|4] -> ends (4, 6) -> Player CANNOT play [2|0] -> PASS -> Opponent plays [4|1] -> LOSS!
    // If Player plays [2|0] on RIGHT -> ends (6, 0) -> Opponent plays [6|4] -> ends (4, 0) -> Player PASS -> Opponent plays [4|1] -> LOSS!
    chain: buildChain([[6, 3], [3, 5], [5, 2]]),
    playerHand: [[2, 6], [0, 2]],
    opponentHand: [[4, 6], [1, 4]],
    hint: 'Un seul côté coupe net l’accès de Fernand au 6.',
    explanation: 'Poser le 6-2 à gauche remplace le 6 par un double 2 : Fernand ne peut plus jouer son 6-4 et tu conclus avec 2-0.',
  },
  {
    id: 7,
    title: 'Crique de Beaulieu',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 7,
    placeId: 7,
    // Board: [1|4]-[4|6]-[6|5] -> ends 1, 5
    // Player: [1|5], [1|0] ; Opponent: [5|3], [3|2]
    // Play [1|5] on RIGHT -> ends (1, 1) -> Opponent PASS -> Player plays [1|0] -> WIN!
    // Play [1|5] on LEFT -> ends (5, 5) -> Opponent plays [5|3] -> ends (3, 5) -> Player PASS -> Opponent plays [3|2] -> LOSS!
    // Play [1|0] on LEFT -> ends (0, 5) -> Opponent plays [5|3] -> ends (0, 3) -> Player PASS -> Opponent plays [3|2] -> LOSS!
    chain: buildChain([[1, 4], [4, 6], [6, 5]]),
    playerHand: [[1, 5], [0, 1]],
    opponentHand: [[3, 5], [2, 3]],
    hint: 'Colette attend un 5 : efface-le dès la première pose.',
    explanation: 'Le 1-5 posé à droite ferme le 5 en créant deux extrémités à 1, bloquant Colette avant ton 1-0 décisif.',
  },
  {
    id: 8,
    title: 'Patio de Trinidad',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 8,
    placeId: 8,
    // Board: [0|3]-[3|6]-[6|2] -> ends 0, 2
    // Player: [0|4], [4|2] ; Opponent: [2|5], [5|1]
    // Play [4|2] on RIGHT -> ends (0, 4) -> Opponent PASS -> Player plays [0|4] -> WIN!
    // Play [0|4] on LEFT -> ends (4, 2) -> Opponent plays [2|5] -> ends (4, 5) -> Player PASS -> Opponent plays [5|1] -> LOSS!
    chain: buildChain([[0, 3], [3, 6], [6, 2]]),
    playerHand: [[0, 4], [2, 4]],
    opponentHand: [[2, 5]],
    hint: 'Supprime l’extrémité 2 avant que Mateo ne pose son dernier domino.',
    explanation: 'En jouant 4-2 à droite, tu effaces le 2 dangereux ; Mateo passe et ton 0-4 ferme la manche.',
  },
  {
    id: 9,
    title: 'Le Piège du Six',
    goalKey: 'puzzle_goal_block',
    goalText: 'Ferme la table et gagne au blocage',
    maxMoves: 2,
    opponentId: 9,
    placeId: 9,
    // Board: [6|0]-[0|4]-[4|5] -> ends 6, 5
    // Player: [5|6], [0|2] (2 pips) ; Opponent: [6|6] (12 pips), [6|3] (9 pips)
    // Play [5|6] on LEFT (6) -> ends (5, 5) -> Opponent PASS -> Player PASS -> BLOCKED! Player 2 < Opponent 21 -> WIN!
    // Play [5|6] on RIGHT (5) -> ends (6, 6) -> Opponent plays [6|6] -> ends (6, 6) -> Player PASS -> Opponent plays [6|3] -> LOSS!
    chain: buildChain([[6, 0], [0, 4], [4, 5]]),
    playerHand: [[5, 6], [0, 2]],
    opponentHand: [[6, 6], [3, 6]],
    hint: 'Gaston est lourd en six : ne lui laisse surtout pas un 6 ouvert.',
    explanation: 'Poser le 5-6 à gauche crée deux bouts à 5 et emprisonne Gaston avec 21 points en main contre tes 2 points.',
  },
  {
    id: 10,
    title: 'Cap-Ferrat 1962',
    goalKey: 'puzzle_goal_3',
    goalText: 'Gagne en trois poses',
    maxMoves: 3,
    opponentId: 10,
    placeId: 10,
    // Board: [4|0]-[0|2]-[2|6] -> ends 4, 6
    // Player: [6|1], [1|1], [4|3] ; Opponent: [3|5] (1 tile)
    // Play [4|3] -> ends (3, 6) -> Opponent plays [3|5] -> LOSS.
    // Play [6|1] -> ends (4, 1) -> Opponent PASS -> Player plays [1|1] -> ends (4, 1) -> Opponent PASS -> Player plays [4|3] -> WIN!
    chain: buildChain([[4, 0], [0, 2], [2, 6]]),
    playerHand: [[1, 6], [1, 1], [3, 4]],
    opponentHand: [[3, 5]],
    hint: 'Solange guette le 3 : garde le 4-3 pour le coup de grâce.',
    explanation: 'Jouer 6-1 puis le double 1 à droite laisse le 3 fermé jusqu’au tout dernier domino.',
  },
  {
    id: 11,
    title: 'Soirée sur le Malecón',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 11,
    placeId: 11,
    // Board: [3|5]-[5|0]-[0|4] -> ends 3, 4
    // Player: [3|4], [3|2] ; Opponent: [4|6], [6|1]
    // Play [3|4] on RIGHT (4) -> ends (3, 3) -> Opponent PASS -> Player plays [3|2] -> WIN!
    // Play [3|4] on LEFT (3) -> ends (4, 4) -> Opponent plays [4|6] -> ends (6, 4) -> Player PASS -> Opponent plays [6|1] -> LOSS!
    // Play [3|2] on LEFT (3) -> ends (2, 4) -> Opponent plays [4|6] -> ends (2, 6) -> Player PASS -> Opponent plays [6|1] -> LOSS!
    chain: buildChain([[3, 5], [5, 0], [0, 4]]),
    playerHand: [[3, 4], [2, 3]],
    opponentHand: [[4, 6], [1, 6]],
    hint: 'Ramon possède un 4 dangereux : ferme ce côté tout de suite.',
    explanation: 'En jouant 3-4 à droite, les deux extrémités passent à 3 : Ramon ne peut plus poser son 4-6 et ton 3-2 gagne.',
  },
  {
    id: 12,
    title: 'Pinède de Juan',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 12,
    placeId: 12,
    // Board: [5|1]-[1|6]-[6|2] -> ends 5, 2
    // Player: [2|4], [4|5] ; Opponent: [5|0], [0|3]
    // Play [4|5] on LEFT (5) -> ends (4, 2) -> Opponent PASS -> Player plays [2|4] -> WIN!
    // Play [2|4] on RIGHT (2) -> ends (5, 4) -> Opponent plays [5|0] -> ends (0, 4) -> Player PASS -> Opponent plays [0|3] -> LOSS!
    chain: buildChain([[5, 1], [1, 6], [6, 2]]),
    playerHand: [[2, 4], [4, 5]],
    opponentHand: [[0, 5]],
    hint: 'Ferme le 5 dès la première pose pour empêcher Yvette de finir.',
    explanation: 'Poser le 4-5 à gauche retire le 5 de la table : Yvette passe son tour et le 2-4 termine la manche.',
  },
  {
    id: 13,
    title: 'Horloge d’Èze',
    goalKey: 'puzzle_goal_block',
    goalText: 'Ferme la table et gagne au blocage',
    maxMoves: 2,
    opponentId: 13,
    placeId: 13,
    // Board: [2|6]-[6|1]-[1|5] -> ends 2, 5
    // Player: [2|5], [0|0] (0 pip) ; Opponent: [5|5] (10 pips), [5|4] (9 pips)
    // Play [2|5] on RIGHT (5) -> ends (2, 2) -> Opponent PASS -> Player PASS -> BLOCKED! 0 < 19 -> WIN!
    // Play [2|5] on LEFT (2) -> ends (5, 5) -> Opponent plays [5|5] -> Player PASS -> Opponent plays [5|4] -> LOSS!
    chain: buildChain([[2, 6], [6, 1], [1, 5]]),
    playerHand: [[2, 5], [0, 0]],
    opponentHand: [[5, 5], [4, 5]],
    hint: 'Ton double blanc pèse zéro point : ferme les 5 pour gagner au comptage.',
    explanation: 'Le 2-5 posé à droite crée un double 2 infranchissable pour Henri, qui reste coincé avec 19 points contre 0.',
  },
  {
    id: 14,
    title: 'Balcon de Santiago',
    goalKey: 'puzzle_goal_3',
    goalText: 'Gagne en trois poses',
    maxMoves: 3,
    opponentId: 14,
    placeId: 14,
    // Board: [6|2]-[2|0]-[0|5] -> ends 6, 5
    // Player: [5|3], [3|3], [6|4] ; Opponent: [4|1] (1 tile)
    // Play [6|4] -> ends (4, 5) -> Opponent plays [4|1] -> LOSS!
    // Play [5|3] -> ends (6, 3) -> Opponent PASS -> Player plays [3|3] -> Opponent PASS -> Player plays [6|4] -> WIN!
    chain: buildChain([[6, 2], [2, 0], [0, 5]]),
    playerHand: [[3, 5], [3, 3], [4, 6]],
    opponentHand: [[1, 4]],
    hint: 'Carmen attend le 4 : écoule d’abord tes 3 sur la droite.',
    explanation: 'En jouant 5-3 puis le double 3 à droite, tu verrouilles le 4 jusqu’à ta troisième pose gagnante.',
  },
  {
    id: 15,
    title: 'Les Oliviers du Cap',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 15,
    placeId: 15,
    // Board: [4|1]-[1|0]-[0|6] -> ends 4, 6
    // Player: [4|6], [4|2] ; Opponent: [6|5], [5|3]
    // Play [4|6] on RIGHT (6) -> ends (4, 4) -> Opponent PASS -> Player plays [4|2] -> WIN!
    // Play [4|6] on LEFT (4) -> ends (6, 6) -> Opponent plays [6|5] -> ends (5, 6) -> Player PASS -> Opponent plays [5|3] -> LOSS!
    // Play [4|2] on LEFT (4) -> ends (2, 6) -> Opponent plays [6|5] -> ends (2, 5) -> Player PASS -> Opponent plays [5|3] -> LOSS!
    chain: buildChain([[4, 1], [1, 0], [0, 6]]),
    playerHand: [[4, 6], [2, 4]],
    opponentHand: [[5, 6], [3, 5]],
    hint: 'Marcel attend le 6 : retourne le 4-6 du bon côté.',
    explanation: 'Poser le 4-6 à droite supprime le 6 et impose deux bouts à 4, ouvrant un tapis rouge à ton 4-2.',
  },
  {
    id: 16,
    title: 'Atelier de Vallauris',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 16,
    placeId: 16,
    // Board: [1|3]-[3|5]-[5|4] -> ends 1, 4
    // Player: [1|2], [2|4] ; Opponent: [4|6], [6|0]
    // Play [2|4] on RIGHT (4) -> ends (1, 2) -> Opponent PASS -> Player plays [1|2] -> WIN!
    // Play [1|2] on LEFT (1) -> ends (2, 4) -> Opponent plays [4|6] -> ends (2, 6) -> Player PASS -> Opponent plays [6|0] -> LOSS!
    chain: buildChain([[1, 3], [3, 5], [5, 4]]),
    playerHand: [[1, 2], [2, 4]],
    opponentHand: [[4, 6]],
    hint: 'Le 4 ouvert permet à Odette de finir : élimine-le d’abord.',
    explanation: 'En posant 2-4 à droite, tu effaces le 4 ; Odette ne peut pas jouer et tu poses tranquillement le 1-2.',
  },
  {
    id: 17,
    title: 'Prado de Cienfuegos',
    goalKey: 'puzzle_goal_block',
    goalText: 'Ferme la table et gagne au blocage',
    maxMoves: 2,
    opponentId: 17,
    placeId: 17,
    // Board: [3|0]-[0|5]-[5|1] -> ends 3, 1
    // Player: [1|3], [0|2] (2 pips) ; Opponent: [3|6] (9 pips), [6|6] (12 pips)
    // Play [1|3] on LEFT (3) -> ends (1, 1) -> Opponent PASS -> Player PASS -> BLOCKED! 2 < 21 -> WIN!
    // Play [1|3] on RIGHT (1) -> ends (3, 3) -> Opponent plays [3|6] -> Player PASS -> Opponent plays [6|6] -> LOSS!
    chain: buildChain([[3, 0], [0, 5], [5, 1]]),
    playerHand: [[1, 3], [0, 2]],
    opponentHand: [[3, 6], [6, 6]],
    hint: 'Ernesto cache un gros 3-6 et le double 6 : ferme sur les 1.',
    explanation: 'Le 1-3 posé à gauche referme la table sur deux extrémités à 1 : Ernesto perd au blocage avec 21 points.',
  },
  {
    id: 18,
    title: 'Sable de Golfe-Juan',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 18,
    placeId: 18,
    // Board: [6|4]-[4|2]-[2|0] -> ends 6, 0
    // Player: [0|0], [6|3] ; Opponent: [3|5] (1 tile)
    // Play [6|3] -> ends (3, 0) -> Opponent plays [3|5] -> LOSS!
    // Play [0|0] -> ends (6, 0) -> Opponent PASS -> Player plays [6|3] -> WIN!
    chain: buildChain([[6, 4], [4, 2], [2, 0]]),
    playerHand: [[0, 0], [3, 6]],
    opponentHand: [[3, 5]],
    hint: 'Paulette attend un 3 : utilise ton double blanc pour garder la main.',
    explanation: 'Poser le double blanc d’abord conserve les bouts 6 et 0, forçant Paulette à passer avant ton 6-3 final.',
  },
  {
    id: 19,
    title: 'Quai de Sanary',
    goalKey: 'puzzle_goal_3',
    goalText: 'Gagne en trois poses',
    maxMoves: 3,
    opponentId: 19,
    placeId: 19,
    // Board: [2|1]-[1|4]-[4|6] -> ends 2, 6
    // Player: [2|5], [5|5], [6|0] ; Opponent: [0|3] (1 tile)
    // Play [6|0] -> ends (2, 0) -> Opponent plays [0|3] -> LOSS!
    // Play [2|5] -> ends (5, 6) -> Opp PASS -> [5|5] -> Opp PASS -> [6|0] -> WIN!
    chain: buildChain([[2, 1], [1, 4], [4, 6]]),
    playerHand: [[2, 5], [5, 5], [0, 6]],
    opponentHand: [[0, 3]],
    hint: 'René n’attend qu’un blanc : travaille d’abord le côté gauche.',
    explanation: 'En jouant 2-5 puis le double 5 à gauche, tu n’offres jamais le blanc à René avant ton ultime domino.',
  },
  {
    id: 20,
    title: 'Brise de Varadero',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 20,
    placeId: 20,
    // Board: [5|3]-[3|6]-[6|1] -> ends 5, 1
    // Player: [1|5], [5|0] ; Opponent: [1|4], [4|2]
    // Play [1|5] on RIGHT (1) -> ends (5, 5) -> Opponent PASS -> Player plays [5|0] -> WIN!
    // Play [1|5] on LEFT (5) -> ends (1, 1) -> Opponent plays [1|4] -> Player PASS -> Opponent plays [4|2] -> LOSS!
    // Play [5|0] on LEFT (5) -> ends (0, 1) -> Opponent plays [1|4] -> Player PASS -> Opponent plays [4|2] -> LOSS!
    chain: buildChain([[5, 3], [3, 6], [6, 1]]),
    playerHand: [[1, 5], [0, 5]],
    opponentHand: [[1, 4], [2, 4]],
    hint: 'Lucia n’a besoin que du 1 pour vider son chevalet.',
    explanation: 'Le 1-5 posé à droite transforme la table en double 5 : Lucia passe et ton 5-0 te donne la victoire.',
  },
  {
    id: 21,
    title: 'Rauba-Capeù',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 21,
    placeId: 21,
    // Board: [4|5]-[5|2]-[2|3] -> ends 4, 3
    // Player: [3|6], [6|4] ; Opponent: [4|0], [0|1]
    // Play [6|4] on LEFT (4) -> ends (6, 3) -> Opponent PASS -> Player plays [3|6] -> WIN!
    // Play [3|6] on RIGHT (3) -> ends (4, 6) -> Opponent plays [4|0] -> ends (0, 6) -> Player PASS -> Opponent plays [0|1] -> LOSS!
    chain: buildChain([[4, 5], [5, 2], [2, 3]]),
    playerHand: [[3, 6], [4, 6]],
    opponentHand: [[0, 4]],
    hint: 'Armand est prêt à bondir sur le 4 pour finir : referme-le en premier.',
    explanation: 'En jouant 4-6 à gauche, tu effaces le 4 qu’Armand attendait et tu conclus ensuite avec le 3-6.',
  },
  {
    id: 22,
    title: 'Plage de la Garoupe',
    goalKey: 'puzzle_goal_block',
    goalText: 'Ferme la table et gagne au blocage',
    maxMoves: 2,
    opponentId: 22,
    placeId: 22,
    // Board: [0|4]-[4|3]-[3|6] -> ends 0, 6
    // Player: [0|6], [1|2] (3 pips) ; Opponent: [6|5] (11 pips), [5|5] (10 pips)
    // Play [0|6] on RIGHT (6) -> ends (0, 0) -> Opp PASS -> Player PASS -> BLOCKED! 3 < 21 -> WIN!
    // Play [0|6] on LEFT (0) -> ends (6, 6) -> Opp plays [6|5] -> Player PASS -> Opp plays [5|5] -> LOSS!
    chain: buildChain([[0, 4], [4, 3], [3, 6]]),
    playerHand: [[0, 6], [1, 2]],
    opponentHand: [[5, 6], [5, 5]],
    hint: 'Simone cache de très gros points autour du 6 : ferme sur deux blancs.',
    explanation: 'Poser le 0-6 à droite impose deux blancs impossibles pour Simone : tu remportes le blocage 3 contre 21.',
  },
  {
    id: 23,
    title: 'Calle Obispo',
    goalKey: 'puzzle_goal_3',
    goalText: 'Gagne en trois poses',
    maxMoves: 3,
    opponentId: 23,
    placeId: 23,
    // Board: [1|5]-[5|3]-[3|2] -> ends 1, 2
    // Player: [2|4], [4|4], [1|6] ; Opponent: [6|0] (1 tile)
    // Play [1|6] -> ends (6, 2) -> Opponent plays [6|0] -> LOSS!
    // Play [2|4] -> Opp PASS -> [4|4] -> Opp PASS -> [1|6] -> WIN!
    chain: buildChain([[1, 5], [5, 3], [3, 2]]),
    playerHand: [[2, 4], [4, 4], [1, 6]],
    opponentHand: [[0, 6]],
    hint: 'Hector guette le 6 pour frapper le bois une dernière fois.',
    explanation: 'Écouler 2-4 puis le double 4 à droite empêche Hector de sortir son 6-0 avant ta victoire.',
  },
  {
    id: 24,
    title: 'Quai Suffren 1962',
    goalKey: 'puzzle_goal_2',
    goalText: 'Gagne en deux poses',
    maxMoves: 2,
    opponentId: 24,
    placeId: 24,
    // Board: [6|5]-[5|4]-[4|1] -> ends 6, 1
    // Player: [1|6], [1|0] ; Opponent: [6|3], [3|2]
    // Play [1|6] on LEFT (6) -> ends (1, 1) -> Opp PASS -> Player plays [1|0] -> WIN!
    // Play [1|6] on RIGHT (1) -> ends (6, 6) -> Opp plays [6|3] -> Player PASS -> Opp plays [3|2] -> LOSS!
    // Play [1|0] on RIGHT (1) -> ends (6, 0) -> Opp plays [6|3] -> Player PASS -> Opp plays [3|2] -> LOSS!
    chain: buildChain([[6, 5], [5, 4], [4, 1]]),
    playerHand: [[1, 6], [0, 1]],
    opponentHand: [[3, 6], [2, 3]],
    hint: 'Jeannine prépare son 6-3 : ferme le 6 dès maintenant.',
    explanation: 'En posant le 1-6 à gauche, les deux bouts deviennent 1 : Jeannine passe et ton 1-0 boucle la partie.',
  },
];

export function getTodayPuzzleIndex(date = new Date()) {
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  );
  return ((dayNumber % DAILY_PUZZLES.length) + DAILY_PUZZLES.length) % DAILY_PUZZLES.length;
}

export function getDailyPuzzleById(id) {
  return DAILY_PUZZLES.find((p) => p.id === id) || DAILY_PUZZLES[0];
}
