import { motion } from "motion/react"
import cn from "../../utils/cn"

// Own ONLINE / OFFLINE dot on the left, active + unread counts on the right
const OnlineStatusBar = ({ online, activeCount, unreadCount }) => {
    return (
        <motion.div className="px-3 pb-2 rounded-2xl @md:px-6">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className={cn("size-2 rounded-full", online ? "bg-online shadow-glow-online animate-pulse" : "bg-muted")} />
                    <span className="text-xs font-mono text-ink-2 tracking-wider">{online ? "ONLINE" : "OFFLINE"}</span>
                </div>
                <div className="flex gap-4 text-xs font-mono text-muted">
                    <span>{`${activeCount} ACTIVE`}</span><span className="text-divider">|</span><span>{`${unreadCount} UNREAD`}</span>
                </div>
            </div>
        </motion.div>
    )
}

export default OnlineStatusBar
