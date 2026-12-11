import { motion } from "motion/react"

const DateSeparator = ({ label }) => {
    return (
        <div className="flex items-center justify-center my-6">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="px-4 py-2 bg-zinc-200 rounded-full">
                <span className="text-xs font-mono text-zinc-500 tracking-widest">{label}</span>
            </motion.div>
        </div>
    )
}

export default DateSeparator
