import { motion } from "motion/react"

// Two faint drifting circles, hidden on short screens; the parent needs `relative` positioning
const FloatingOrbs = () => {
    return (
        <>
            <motion.div animate={{ y: [0, -20, 0], x: [0, 10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true" className="pointer-events-none absolute top-1/4 left-1/4 size-16 rounded-full bg-page shadow-raised opacity-40 short:hidden"
            />
            <motion.div animate={{ y: [0, 20, 0], x: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                aria-hidden="true" className="pointer-events-none absolute bottom-1/4 right-1/4 size-12 rounded-full bg-page shadow-raised opacity-40 short:hidden"
            />
        </>
    )
}

export default FloatingOrbs
