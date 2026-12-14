import { motion } from "motion/react"
import cn from "../../utils/cn"

const MessageBubble = ({ text, time, isSent, isRead }) => {

    // isSent true -> txt send by logged in user

    const dotCls = cn("size-1 rounded-full", isRead ? "bg-accent-hi shadow-glow-accent" : "bg-faint")

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
            className={cn("flex mb-4", isSent ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-3/4 flex flex-col gap-1", isSent ? "items-end" : "items-start")}>
                <div className={cn("px-4 py-3 rounded-2xl w-fit max-w-full", isSent ? "bg-ink rounded-br-none shadow-ink" : "bg-page rounded-bl-none shadow-raised")}>
                    <p className={cn("font-mono text-sm wrap-break-word min-w-0", isSent ? "text-on-ink" : "text-ink")}>{text}</p>
                </div>
                <div className="flex items-center gap-2 px-2">
                    <span className="text-xs font-mono text-muted">{time}</span>
                    {isSent && (
                        <div className="flex gap-0.5">
                            <div className={dotCls} />
                            <div className={dotCls} />
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    )
}

export default MessageBubble
