export const levels = {
  high: { detail: 1, samples: 500, dpr: 1.65, antialias: true, fine: true },
  medium: { detail: 0.7, samples: 300, dpr: 1.3, antialias: true, fine: false },
  low: { detail: 0.46, samples: 150, dpr: 1, antialias: true, fine: false },
};
export type Quality = keyof typeof levels;
export const optics = { damping: 5, hoverDamping: 2.25 };
export const anchors = [
  "intro",
  "work",
  "about",
  "skills",
  "experience",
  "contact",
];
// The scale represents a virtual descent from the surface to 1,000 m.
export const stations = [
  ["Surface", 0],
  ["Selected work", 120],
  ["About", 540],
  ["Skills", 660],
  ["Experience", 780],
  ["Contact", 1000],
] as const;

export function depthAt(top: number, offsets: number[]) {
  let i = 0;
  while (i < offsets.length - 2 && top >= offsets[i + 1]) i++;
  const span = Math.max(1, offsets[i + 1] - offsets[i]);
  const fraction = Math.max(0, Math.min(1, (top - offsets[i]) / span));
  return stations[i][1] + fraction * (stations[i + 1][1] - stations[i][1]);
}

export const motion = { enter: 0.78, section: 0.68, hover: 0.32 };
