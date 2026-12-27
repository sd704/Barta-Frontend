import { motion } from "motion/react"
import { User } from "lucide-react"
import cn from "../../utils/cn"

const ChatItem = ({ userData, message, time, unread, isOnline, active = false, onClick }) => {

    const unknown = userData?.isUnknown
    const fullName = unknown ? "Unknown User" : userData.fullName
    const avatar = unknown ? null : userData.pfp
    const variants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }

    return (
        <motion.div
            variants={variants}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            aria-current={active || undefined}
            className={cn("relative p-4 @md:p-5 bg-page rounded-2xl shadow-raised cursor-pointer group border-l-2", active ? "border-accent" : "border-transparent")}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
        >

            <div className="flex items-center gap-3 @md:gap-4">
                {/* Avatar */}
                <div className="relative shrink-0">
                    <div className={cn("size-12 bg-page rounded-full shadow-inset-deep flex items-center justify-center overflow-hidden", !avatar && "text-accent")}>
                        {avatar && <img src={avatar} alt={fullName} className="size-full object-cover" />}
                        {!avatar && <User aria-hidden="true" />}
                    </div>
                    {isOnline && <div className="absolute bottom-0 right-0 size-3 bg-online rounded-full shadow-glow-online" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                        <h3 className={cn("font-mono text-sm tracking-wider group-hover:text-accent truncate", active ? "text-accent" : "text-ink")}>{fullName}</h3>
                        <span className="shrink-0 text-xs font-mono text-muted ml-2">{time}</span>
                    </div>
                    <p className="text-xs font-mono text-muted truncate">{message}</p>
                </div>

                {/* Unread Badge */}
                {typeof unread !== 'undefined' && unread > 0 && (
                    <div className="shrink-0 size-6 bg-accent rounded-full shadow-glow-accent flex items-center justify-center">
                        <span className="text-xs font-mono text-on-accent">{unread}</span>
                    </div>
                )}
            </div>
        </motion.div>
    )
}

export default ChatItem
