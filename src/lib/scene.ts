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
// Water depth and light at each section, in anchor order.
export const timeline = [
  [0, 1],
  [0.33, 0.87],
  [0.86, 0.15],
  [0.88, 0.15],
  [0.92, 0.12],
  [0.74, 0.42],
];
export const motion = { enter: 0.78, section: 0.68, hover: 0.32 };
