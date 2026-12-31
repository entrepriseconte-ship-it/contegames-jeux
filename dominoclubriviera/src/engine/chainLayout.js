/**
 * Domino Club — Riviera 1962
 * Intelligent 2D Chain Layout Engine with clean 90° snake turns,
 * perpendicular doubles, auto-zoom & exact hit targets for left/right ends.
 */

const BASE_LONG = 104;
const BASE_SHORT = 54;
const GAP = 3;

/**
 * Given a chain array from dominoEngine:
 * chain[i] = { id, a, b, leftVal, rightVal, isDouble, owner, moveIndex }
 * Note: chain[0].leftVal is openLeft, chain[chain.length-1].rightVal is openRight.
 *
 * We anchor around the first placed tile (moveIndex === 1, or middle tile for puzzles)
 * and grow LEFT branch leftward (snaking up/right/up/left if long) and RIGHT branch
 * rightward (snaking down/left/down/right if long).
 * Guarantees zero overlap even with all 28 tiles on the table!
 */
export function computeChainLayout(chain, viewportW, viewportH, padding = { x: 42, y: 36 }) {
  const safeW = Math.max(240, viewportW - padding.x * 2);
  const safeH = Math.max(160, viewportH - padding.y * 2);

  if (!chain || chain.length === 0) {
    return {
      items: [],
      anchors: {
        center: {
          x: viewportW / 2,
          y: viewportH / 2,
          w: BASE_LONG,
          h: BASE_SHORT,
          angle: 0,
          side: 'center',
        },
        left: null,
        right: null,
      },
      scale: Math.min(1, safeW / 380),
      offsetX: viewportW / 2,
      offsetY: viewportH / 2,
    };
  }

  // Center short chains (<= 4 tiles) on middle tile so puzzles & openings stay balanced horizontally;
  // for longer live chains anchor on the first placed tile (smallest moveIndex) so the chain never jumps.
  let anchorIdx = Math.floor(chain.length / 2);
  if (chain.length > 4) {
    let minMove = Infinity;
    for (let i = 0; i < chain.length; i++) {
      const mi = chain[i].moveIndex ?? i + 1;
      if (mi < minMove) {
        minMove = mi;
        anchorIdx = i;
      }
    }
  }

  // Choose virtual max row span before curving cleanly so 3-4 tile rows stay horizontal & long chains wrap
  const aspect = safeW / safeH;
  const maxHalfSpan = aspect > 1.35 ? 370 : aspect > 1.0 ? 290 : 225;
  const rowStep = BASE_LONG + 18;

  const rawItems = new Array(chain.length);

  // Place anchor at (0, 0)
  const anchorTile = chain[anchorIdx];
  const anchorVertical = anchorTile.isDouble;
  const anchorW = anchorVertical ? BASE_SHORT : BASE_LONG;
  const anchorH = anchorVertical ? BASE_LONG : BASE_SHORT;
  rawItems[anchorIdx] = {
    tile: anchorTile,
    cx: 0,
    cy: 0,
    w: anchorW,
    h: anchorH,
    // valA is rendered on top/left depending on orientation
    orientation: anchorVertical ? 'vertical' : 'horizontal',
    val1: anchorTile.leftVal,
    val2: anchorTile.rightVal,
  };

  // Helper to advance a snake arm starting from anchor edge
  function layoutArm(indices, initialDirX, turnSignY) {
    // dir: 'R' (+x), 'L' (-x), 'U' (-y), 'D' (+y)
    let dirX = initialDirX; // +1 or -1
    let rowY = 0;
    let cursorX = dirX > 0 ? anchorW / 2 : -anchorW / 2;
    let cursorY = 0;
    let mode = 'horizontal'; // 'horizontal' | 'cornerDown' | 'returning'
    let cornerStepsRemaining = 0;
    let justTurned = false;

    for (let k = 0; k < indices.length; k++) {
      const idx = indices[k];
      const tile = chain[idx];
      const isLeftArm = initialDirX < 0;

      // For right arm, incoming end matches tile.leftVal, outgoing end is tile.rightVal.
      // For left arm, incoming end matches tile.rightVal, outgoing end is tile.leftVal.
      const inVal = isLeftArm ? tile.rightVal : tile.leftVal;
      const outVal = isLeftArm ? tile.leftVal : tile.rightVal;

      if (mode === 'corner') {
        // Vertical transition tile moving by turnSignY
        const w = BASE_SHORT;
        const h = BASE_LONG;
        const cx = cursorX;
        const cy = cursorY + turnSignY * (h / 2 + GAP);

        const val1 = turnSignY > 0 ? inVal : outVal; // top half
        const val2 = turnSignY > 0 ? outVal : inVal; // bottom half

        rawItems[idx] = {
          tile,
          cx,
          cy,
          w,
          h,
          orientation: 'vertical',
          val1,
          val2,
        };

        cursorY = cy + turnSignY * (h / 2);
        cornerStepsRemaining -= 1;
        if (cornerStepsRemaining <= 0) {
          // Flip horizontal direction on the new row
          dirX = -dirX;
          rowY = cursorY + turnSignY * (BASE_SHORT / 2 + GAP);
          cursorX = cx + dirX * (BASE_SHORT / 2);
          cursorY = rowY;
          mode = 'horizontal';
          justTurned = true;
        }
        continue;
      }

      // Horizontal placement
      const prevItem = k > 0 ? rawItems[indices[k - 1]] : rawItems[anchorIdx];
      const prevVertical = !!(prevItem && prevItem.orientation === 'vertical');
      const isDouble = tile.isDouble;
      // Jamais de double vertical juste après un virage ou un autre domino vertical (évite 2 verticaux collés flanc contre flanc !)
      const renderAsVerticalDouble = isDouble && !justTurned && !prevVertical;
      const w = renderAsVerticalDouble ? BASE_SHORT : BASE_LONG;
      const h = renderAsVerticalDouble ? BASE_LONG : BASE_SHORT;
      const nextEdgeX = cursorX + dirX * (w + GAP);

      // Check if we would exceed horizontal span — if so, make a crisp vertical turn tile (jamais juste après un vertical) !
      if (Math.abs(nextEdgeX) > maxHalfSpan && k > 0 && !justTurned && !prevVertical) {
        // Place this tile vertically going toward turnSignY aligned with previous end
        const vw = BASE_SHORT;
        const vh = BASE_LONG;
        const turnX = cursorX - dirX * (BASE_SHORT / 2);
        const prevHalfH = prevItem ? prevItem.h / 2 : BASE_SHORT / 2;
        // Espace généreux pour qu'un double sur la nouvelle ligne ne frôle jamais la ligne précédente
        const cy = rowY + turnSignY * (prevHalfH + vh / 2 + GAP + 2);

        const val1 = turnSignY > 0 ? inVal : outVal;
        const val2 = turnSignY > 0 ? outVal : inVal;

        rawItems[idx] = {
          tile,
          cx: turnX,
          cy,
          w: vw,
          h: vh,
          orientation: 'vertical',
          val1,
          val2,
        };

        // Immediately switch direction on the new row for the next tile
        dirX = -dirX;
        cursorX = turnX + dirX * (vw / 2);
        // Align rowY with bottom/top half of the vertical corner tile for authentic domino L-turn
        rowY = cy + turnSignY * (vh / 2 - BASE_SHORT / 2);
        cursorY = rowY;
        justTurned = true;
        continue;
      }

      const cx = cursorX + dirX * (w / 2 + GAP);
      const cy = rowY;

      let val1, val2;
      if (isDouble) {
        val1 = tile.a;
        val2 = tile.b;
      } else if (dirX > 0) {
        val1 = inVal;
        val2 = outVal;
      } else {
        val1 = outVal;
        val2 = inVal;
      }

      rawItems[idx] = {
        tile,
        cx,
        cy,
        w,
        h,
        orientation: renderAsVerticalDouble ? 'vertical' : 'horizontal',
        val1,
        val2,
      };

      cursorX = cx + dirX * (w / 2);
      justTurned = false;
    }

    // Compute open anchor point right after the last tile of this arm
    const lastIdx = indices.length > 0 ? indices[indices.length - 1] : anchorIdx;
    const lastItem = rawItems[lastIdx];
    const lastVertical = !!(lastItem && lastItem.orientation === 'vertical');
    const wouldExceed =
      Math.abs(cursorX + dirX * (BASE_LONG + GAP)) > maxHalfSpan &&
      indices.length > 0 &&
      !justTurned &&
      !lastVertical;

    if (wouldExceed) {
      return {
        cx: cursorX - dirX * (BASE_SHORT / 2),
        cy: rowY + turnSignY * (lastItem.h / 2 + BASE_LONG / 2 + GAP),
        w: BASE_SHORT,
        h: BASE_LONG,
        orientation: 'vertical',
        // Growing downward (+1) -> new tile attaches via its TOP half; growing upward (-1) -> via its BOTTOM half
        attachEdge: turnSignY > 0 ? 'top' : 'bottom',
      };
    }

    return {
      cx: cursorX + dirX * (BASE_LONG / 2 + GAP + 2),
      cy: rowY,
      w: BASE_LONG,
      h: BASE_SHORT,
      orientation: 'horizontal',
      // Growing rightward (+1) -> new tile attaches via its LEFT half; growing leftward (-1) -> via its RIGHT half
      attachEdge: dirX > 0 ? 'left' : 'right',
    };
  }

  const rightIndices = [];
  for (let i = anchorIdx + 1; i < chain.length; i++) rightIndices.push(i);
  const leftIndices = [];
  for (let i = anchorIdx - 1; i >= 0; i--) leftIndices.push(i);

  const rightEndRaw = layoutArm(rightIndices, +1, +1);
  const leftEndRaw = layoutArm(leftIndices, -1, -1);

  // Compute bounding box including anchors (with slight margin so drop targets are always inside felt)
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const includeBox = (b) => {
    minX = Math.min(minX, b.cx - b.w / 2);
    maxX = Math.max(maxX, b.cx + b.w / 2);
    minY = Math.min(minY, b.cy - b.h / 2);
    maxY = Math.max(maxY, b.cy + b.h / 2);
  };

  for (const item of rawItems) includeBox(item);
  // Include anchor drop zones in fit calculation so player can always reach them cleanly
  includeBox({ cx: leftEndRaw.cx, cy: leftEndRaw.cy, w: leftEndRaw.w * 0.85, h: leftEndRaw.h * 0.85 });
  includeBox({ cx: rightEndRaw.cx, cy: rightEndRaw.cy, w: rightEndRaw.w * 0.85, h: rightEndRaw.h * 0.85 });

  const contentW = Math.max(120, maxX - minX);
  const contentH = Math.max(80, maxY - minY);
  const maxScale = chain.length <= 3 ? 1.12 : chain.length <= 6 ? 1.0 : 0.94;
  const scale = Math.max(0.36, Math.min(maxScale, safeW / contentW, safeH / contentH));

  const centerRawX = (minX + maxX) / 2;
  const centerRawY = (minY + maxY) / 2;
  const toScreenX = (x) => viewportW / 2 + (x - centerRawX) * scale;
  const toScreenY = (y) => viewportH / 2 + (y - centerRawY) * scale;

  const items = rawItems.map((it) => ({
    tile: it.tile,
    x: toScreenX(it.cx),
    y: toScreenY(it.cy),
    w: it.w * scale,
    h: it.h * scale,
    orientation: it.orientation,
    val1: it.val1,
    val2: it.val2,
    scale,
  }));

  const anchors = {
    center: null,
    left: {
      side: 'left',
      x: toScreenX(leftEndRaw.cx),
      y: toScreenY(leftEndRaw.cy),
      w: leftEndRaw.w * scale,
      h: leftEndRaw.h * scale,
      orientation: leftEndRaw.orientation,
      attachEdge: leftEndRaw.attachEdge,
      value: chain[0].leftVal,
    },
    right: {
      side: 'right',
      x: toScreenX(rightEndRaw.cx),
      y: toScreenY(rightEndRaw.cy),
      w: rightEndRaw.w * scale,
      h: rightEndRaw.h * scale,
      orientation: rightEndRaw.orientation,
      attachEdge: rightEndRaw.attachEdge,
      value: chain[chain.length - 1].rightVal,
    },
  };

  return { items, anchors, scale, offsetX: centerRawX, offsetY: centerRawY };
}
