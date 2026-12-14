import { extendTailwindMerge } from 'tailwind-merge';
import clsx from 'clsx';

// The named shadows from styles/tokens.css, so e.g. "shadow-raised" and "shadow-md" replace each other
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            container: ["unit-1", "unit-2"],
            shadow: ["raised-lg", "raised", "raised-hover", "raised-sm", "key", "knob", "inset", "inset-focus", "inset-deep", "ink", "ink-edge", "ink-sm", "soft", "lift", "dot", "glow-accent", "glow-online", "overlay", "led-on", "led-off"],
        },
    },
});

const cn = (...inputs) => twMerge(clsx(inputs))

export default cn
