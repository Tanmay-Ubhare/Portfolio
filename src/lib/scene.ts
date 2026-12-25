export const levels = {
  high: { detail: 1, samples: 500, dpr: 1.65, antialias: true, fine: true },
  medium: { detail: 0.7, samples: 300, dpr: 1.3, antialias: true, fine: false },
  low: { detail: 0.46, samples: 150, dpr: 1, antialias: true, fine: false },
};
export type Quality = keyof typeof levels;
export const optics = { ior: 1.47, damping: 5, hoverDamping: 2.25 };
export const anchors = [
  "intro",
  "about",
  "skills",
  "work",
  "experience",
  "contact",
];
// Viewport anchor, lens range, lens angles, depth, illumination, opacity & FOV.
export const timeline = [
  [0.646, 0.502, 5, 0.72, -0.07, 0, 1, 1, 40],
  [0.982, 0.42, 3.45, 1.32, -0.48, 0.47, 0.63, 0.28, 45],
  [0.797, 0.54, 6.8, 2.22, 0.09, 0.68, 0.52, 0.67, 43],
  [1.03, 0.43, 3.5, 2.92, -2.99, 0.84, 0.3, 0.13, 49],
  [-0.04, 0.53, 4.2, 3.87, -3.6, 1, 0.36, 0.16, 43],
  [0.945, 0.48, 5.9, 5.21, -4.2, 0.15, 0.92, 0.15, 40],
];
export const motion = { enter: 0.78, section: 0.68, hover: 0.32 };
