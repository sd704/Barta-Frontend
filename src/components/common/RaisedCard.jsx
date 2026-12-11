import { motion } from "motion/react"

const CORNERS = ["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"]

// Raised neumorphic card, by default with a dot in each corner; className sets size and padding, rest goes to motion.div
const RaisedCard = ({ className = "p-8", dots = true, children, ...motionProps }) => {
    return (
        <motion.div className={`bg-zinc-200 relative rounded-3xl ${className}`}
            style={{ boxShadow: "12px 12px 24px rgba(0,0,0,0.2), -12px -12px 24px rgba(255,255,255,0.8)" }}
            {...motionProps}>
            {dots && CORNERS.map(pos => (
                <div key={pos} className={`absolute ${pos} w-3 h-3 bg-zinc-200 rounded-full`}
                    style={{ boxShadow: "3px 3px 6px rgba(0,0,0,0.2), -2px -2px 4px rgba(255,255,255,0.7), inset 1px 1px 2px rgba(255,100,0,0.3)" }} />
            ))}
            {children}
        </motion.div>
    )
}

export default RaisedCard
