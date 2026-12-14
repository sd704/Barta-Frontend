import { motion } from "motion/react"
import RollingDigit from './RollingDigit.jsx'

const StatsCard = ({ label, value }) => {

    const number = parseInt(value) || 0

    const formatted = (number) => {
        if (number >= 1_000_000_000_000) return (number / 1_000_000_000_000).toFixed(1) + "T"
        if (number >= 1_000_000_000) return (number / 1_000_000_000).toFixed(1) + "B"
        if (number >= 1_000_000) return (number / 1_000_000).toFixed(1) + "M"
        if (number >= 1_000) return (number / 1_000).toFixed(1) + "K"
        return Math.round(number).toLocaleString("en-US")
    }

    return (
        <motion.div
            className="bg-page rounded-2xl p-5 shadow-raised hover:shadow-raised-hover transition-shadow duration-300 ease-in-out"
            whileHover={{ y: -2 }}
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}>
            <div className="text-muted text-sm uppercase tracking-wider mb-2 font-mono">
                {label}
            </div>
            <motion.div className="text-ink text-3xl font-mono flex ">
                {formatted(number).split("").map((char, index) => {

                    // If number → roll
                    if (!isNaN(char) && char !== " ") {
                        return <RollingDigit key={index} digit={parseInt(char)} index={index} />
                    }

                    // If ".", ",", "K/M/B"
                    return <div key={index} className="h-8">{char}</div>
                })}
            </motion.div>
        </motion.div>
    )
}

export default StatsCard
