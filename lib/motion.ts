export const viewportOnce = {
  once: true,
  margin: "0px 0px -12% 0px",
};

export const fadeUp = {
  // Content stays readable even when animation frames are throttled or disabled.
  hidden: { opacity: 1, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export const revealSoft = {
  hidden: { opacity: 1, scale: 0.99 },
  visible: { opacity: 1, scale: 1 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
};

export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { y: -8, scale: 1.012 },
  tap: { scale: 0.99 },
};

export const editorialTransition = {
  duration: 0.62,
  ease: "easeOut",
} as const;

export const quickTransition = {
  duration: 0.28,
  ease: "easeOut",
} as const;
