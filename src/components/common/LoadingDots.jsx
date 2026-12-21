import { motion } from "motion/react"

// LOADING label over five bouncing orange keys; PageLoader centres it on the screen. label: e.g. "SAVING"
const LoadingDots = ({ label = "LOADING" }) => {
    return (
        <motion.div className="flex flex-col items-center" role="status" aria-label={label.toLowerCase()}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}>
            <span className="font-mono tracking-widest text-muted">{label}</span>

            <div className="flex gap-3">
                {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div key={i} className="size-2.5 rounded-sm bg-accent"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1, y: [-2, 2, -2] }}
                        transition={{
                            scale: { delay: i * 0.1, duration: 0.3 },
                            y: { delay: i * 0.2, duration: 0.6, repeat: Infinity, ease: "easeInOut" },
                        }}
                    />
                ))}
            </div>
        </motion.div>
    )
}

export default LoadingDots
