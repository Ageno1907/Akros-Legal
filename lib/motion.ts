export const motionTokens = {
  durations: {
    fast: 0.28,
    base: 0.55,
    slow: 0.8,
    route: 0.68,
    counter: 1.3,
  },
  delays: {
    step: 0.08,
    section: 0.14,
  },
  blur: {
    subtle: 6,
    base: 10,
    strong: 14,
  },
  distance: {
    small: 18,
    medium: 24,
    large: 32,
  },
  parallax: {
    subtle: 18,
    medium: 24,
    strong: 30,
  },
  hover: {
    button: 6,
    card: 10,
    magnetic: 10,
  },
  easings: {
    editorial: [0.22, 1, 0.36, 1] as const,
    smooth: [0.16, 1, 0.3, 1] as const,
    gentle: [0.25, 0.1, 0.25, 1] as const,
  },
}

export const viewportOnce = {
  once: true,
  amount: 0.2,
}

