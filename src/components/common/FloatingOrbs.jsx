import { motion } from "motion/react"

// Two faint drifting circles; the parent needs `relative` positioning
const FloatingOrbs = () => {
    return (
        <>
            <motion.div animate={{ y: [0, -20, 0], x: [0, 10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-zinc-200 shadow-[8px_8px_16px_#c5c5c5,-8px_-8px_16px_#ffffff] opacity-40"
            />
            <motion.div animate={{ y: [0, 20, 0], x: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-1/4 w-12 h-12 rounded-full bg-zinc-200 shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] opacity-40"
            />
        </>
    )
}

export default FloatingOrbs
