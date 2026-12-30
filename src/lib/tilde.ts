/** Room around the wave for its round ends and its tallest crest. */
export const TILDE_VIEWBOX = "0 0 100 52";

/**
 * The tilde from "Beleña" as one period of a wave.
 * `phase` slides the wave along; at 0 (or any full turn) it is a plain tilde.
 */
export function tildePath(phase = 0) {
  const points = Array.from({ length: 33 }, (_, i) => {
    const t = i / 32;
    const y = 26 - 15 * Math.sin(t * 2 * Math.PI + phase);
    return `${(9 + t * 82).toFixed(1)} ${y.toFixed(1)}`;
  });
  return `M${points.join("L")}`;
}
