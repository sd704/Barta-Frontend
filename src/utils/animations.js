export const EASE_OUT = [0.16, 1, 0.3, 1];

// Headers and cards rise in; i staggers items in a list
export const fadeUp = (i = 0) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: i * 0.05, ease: EASE_OUT },
});
