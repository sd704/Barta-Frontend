import { motion } from "motion/react";
import { ease } from "./primitives";

// Animated milestone path behind the hero and the final CTA; drawn in currentColor (accent)
const BackgroundTimeline = ({ finale = false }) => {
    const milestones = [
        { x: 6, y: 78 },
        { x: 26, y: 58 },
        { x: 48, y: 70 },
        { x: 70, y: 40 },
        { x: 92, y: 26 },
    ];
    return (
        <svg className="pointer-events-none absolute inset-0 h-full w-full text-accent" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <defs>
                <linearGradient id={finale ? "tlg-finale" : "tlg"} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
                    <stop offset="50%" stopColor="currentColor" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" />
                </linearGradient>
            </defs>
            <motion.path
                d="M 6 78 C 16 70, 18 60, 26 58 S 42 78, 48 70 S 62 36, 70 40 S 86 32, 92 26"
                stroke={`url(#${finale ? "tlg-finale" : "tlg"})`}
                strokeWidth="0.35"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: finale ? 3.4 : 3.8, ease, delay: 0.2 }}
            />
            {milestones.map((m, i) => (
                <g key={i} transform={`translate(${m.x} ${m.y})`}>
                    <motion.circle r="0.9" fill="currentColor"
                        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.55, duration: 0.4, ease }} />
                    <motion.circle r="2.4" fill="currentColor" opacity={0.18}
                        initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }}
                        transition={{ delay: 0.4 + i * 0.55, duration: 1.2, ease }} />
                </g>
            ))}
        </svg>
    );
};

export default BackgroundTimeline;
