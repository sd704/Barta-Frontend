import { motion, AnimatePresence } from "motion/react"

// "<name> is typing" bubble; hidden when name is empty
const TypingIndicator = ({ name }) => {
    return (
        <AnimatePresence mode="wait">
            {name &&
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="mb-4 flex items-center gap-2">
                    <div className="flex items-center gap-2">
                        <div className="px-4 py-3 bg-page rounded-xl rounded-bl-none shadow-raised inline-flex gap-1 items-center">
                            <span className="mr-1 text-sm font-mono text-accent">{`${name} is typing`}</span>
                            {[0, 0.2, 0.4].map(delay => (
                                <motion.div key={delay} className="size-2 bg-accent rounded-full" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay }} />
                            ))}
                        </div>
                    </div>
                </motion.div>}
        </AnimatePresence>
    )
}

export default TypingIndicator
