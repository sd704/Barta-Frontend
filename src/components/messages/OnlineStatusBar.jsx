import { motion } from "motion/react"

// Own ONLINE / OFFLINE dot on the left, active + unread counts on the right
const OnlineStatusBar = ({ online, activeCount, unreadCount }) => {
    return (
        <motion.div className="py-2 px-6 rounded-2xl">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 ${online ? "bg-green-500 animate-pulse" : "bg-zinc-600"} rounded-full`}
                        style={online ? { boxShadow: "0 0 8px rgba(34,197,94,0.6)" } : {}} />
                    <span className="text-xs font-mono text-zinc-600 tracking-wider">{online ? "ONLINE" : "OFFLINE"}</span>
                </div>
                <div className="flex gap-4 text-xs font-mono text-zinc-500">
                    <span>{`${activeCount} ACTIVE`}</span><span className="text-zinc-300">|</span><span>{`${unreadCount} UNREAD`}</span>
                </div>
            </div>
        </motion.div>
    )
}

export default OnlineStatusBar
