import { motion } from "motion/react"
import DateSeparator from "./DateSeparator"
import MessageBubble from "./MessageBubble"
import TypingIndicator from "./TypingIndicator"

const formatTime = (iso) => new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })

// timeLine items are { type: "DATE", data: label } or { type: "MESSAGE", data: message }; endRef sits after the last bubble
const MessageThread = ({ timeLine, loggedInUserId, typingName, endRef }) => {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            {timeLine.map(({ type, data }) => type === "DATE"
                ? <DateSeparator key={data} label={data} />
                : <MessageBubble key={data._id} text={data.text} time={formatTime(data.createdAt)} isSent={data.senderId === loggedInUserId} isRead={data.isRead || false} />
            )}
            <TypingIndicator name={typingName} />
            <div ref={endRef} />
        </motion.div>
    )
}

export default MessageThread
