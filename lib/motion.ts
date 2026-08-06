export const motionTokens = {
  durations: {
    fast: 0.28,
    base: 0.6,
    slow: 0.85,
    route: 0.68,
    counter: 1.4,
  },
  delays: {
    step: 0.07,
    section: 0.12,
  },
  blur: {
    subtle: 4,
    base: 8,
    strong: 12,
  },
  distance: {
    small: 16,
    medium: 24,
    large: 40,
  },
  parallax: {
    subtle: 20,
    medium: 32,
    strong: 48,
  },
  hover: {
    button: 6,
    card: 8,
    magnetic: 12,
  },
  easings: {
    editorial: [0.16, 1, 0.3, 1] as const,
    smooth: [0.22, 1, 0.36, 1] as const,
    gentle: [0.25, 0.1, 0.25, 1] as const,
    springLike: [0.34, 1.56, 0.64, 1] as const,
  },
  springs: {
    gentle: { stiffness: 120, damping: 20, mass: 0.8 },
    responsive: { stiffness: 260, damping: 26, mass: 0.3 },
    bouncy: { stiffness: 380, damping: 22, mass: 0.2 },
  },
}

export const viewportOnce = {
  once: true,
  amount: 0.25,
}
