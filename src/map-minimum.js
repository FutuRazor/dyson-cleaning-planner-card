// Three existing 40px zone-handle targets keep the map's shorter side usable.
// Width remains the hard limit, including unusually wide or tall floor plans.
export const MAP_MINIMUM_SHORT_SIDE = 120;

export function mapMinimumHeight(width, height, availableWidth, rotation = 0) {
  if (!(Number.isFinite(availableWidth) && availableWidth > 0)) return 0;
  if (![width,height].every(value => Number.isFinite(value) && value > 0)) {
    width = 4; height = 3; rotation = 0;
  }
  if (rotation === 90 || rotation === 270) [width,height] = [height,width];
  const scale = Math.min(MAP_MINIMUM_SHORT_SIDE / Math.min(width,height),availableWidth / width);
  return height * scale;
}
