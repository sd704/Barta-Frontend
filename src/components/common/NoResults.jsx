import { motion } from "motion/react"

const NoResults = () => {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-10 text-center">
            <p className="text-zinc-500 font-mono text-sm">NO_RESULTS</p>
            <p className="text-zinc-400 text-xs mt-1">Try a different filter or tab</p>
        </motion.div>
    )
}

export default NoResults
