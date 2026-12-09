/**
 * Drop duplicate `src` values within one gallery band (grid / mosaic).
 * @param {{ src?: string, alt: string, slot?: string }[]} tiles
 */
export function uniqueGalleryTiles(tiles) {
  const seen = new Set();
  return tiles.filter((tile) => {
    if (!tile?.src) return false;
    if (seen.has(tile.src)) return false;
    seen.add(tile.src);
    return true;
  });
}