// Deterministic seeded random so every render of a scene is identical
// on both panels and across screenshot runs.
export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return function next() {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function seededPoints(seed, count, w, h) {
  const rng = makeRng(seed);
  const pts = [];
  for (let i = 0; i < count; i++) pts.push({ x: rng() * w, y: rng() * h, r: 0.6 + rng() * 1.7, a: 0.25 + rng() * 0.75 });
  return pts;
}
