import { motion, AnimatePresence } from "motion/react"

// "<name> is typing" bubble; hidden when name is empty
const TypingIndicator = ({ name }) => {
    return (
        <AnimatePresence mode="wait">
            {name &&
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="mb-4 flex items-center gap-2">
                    <div className="flex items-center gap-2">
                        <div className="px-4 py-3 bg-zinc-200 rounded-xl rounded-bl-none inline-flex gap-1 items-center"
                            style={{ boxShadow: "8px 8px 16px rgba(0,0,0,0.15), -6px -6px 12px rgba(255,255,255,0.7)" }}>
                            <span className="mr-1 text-sm font-mono text-orange-600">{`${name} is typing`}</span>
                            {[0, 0.2, 0.4].map(delay => (
                                <motion.div key={delay} className="w-2 h-2 bg-orange-600 rounded-full" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay }} />
                            ))}
                        </div>
                    </div>
                </motion.div>}
        </AnimatePresence>
    )
}

export default TypingIndicator
