// The one easing curve of the app (CSS: ease-out-expo)
export const EASE_OUT = [0.16, 1, 0.3, 1];

// Seconds
export const DUR = { press: 0.12, state: 0.2, enter: 0.35, reveal: 0.6 };

export const SPRING_PRESS = { type: "spring", stiffness: 400, damping: 25 };

// whileTap for every pressable control
export const TAP = { scale: 0.97 };

export const STATE = { duration: DUR.state, ease: EASE_OUT };

// Headers and cards rise in; i staggers items in a list
export const fadeUp = (i = 0) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DUR.reveal, delay: Math.min(i * 0.05, 0.4), ease: EASE_OUT },
});

// Panels and status screens entering the page (old AuthLayout / StatusScreen motion)
export const panelEnter = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DUR.reveal, ease: EASE_OUT },
};
