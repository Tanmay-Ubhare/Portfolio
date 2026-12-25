import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// The three layers match the first three entries in the skills directory.
export const gap = 0.815;
export function makeStack(detail = 1) {
  return new RoundedBoxGeometry(
    1.98,
    0.172,
    1.6,
    Math.max(2, Math.round(detail * 6)),
    0.081,
  );
}
