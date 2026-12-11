import { motion } from "motion/react"
import ChatItem from "./ChatItem"
import NoResults from "../common/NoResults"
import getDateLabel from "../../utils/getDateLabel"
import { getChatPreviewText } from "../../utils/chatListHelpers"

const variants = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.05 } } }

// Scrollable inbox; presence decides each peer's online dot
const ChatList = ({ chats, presence, onOpen }) => {
    return (
        <motion.div variants={variants} initial="initial" animate="animate" className="py-4 px-6 flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {chats.map(chat => (
                <ChatItem key={chat.chatId} userData={chat.peer}
                    message={getChatPreviewText(chat)}
                    time={getDateLabel(chat.messages.at(-1).createdAt, false)}
                    unread={chat.unread}
                    isOnline={!chat.peer?.isUnknown && presence[chat.peerId]?.isOnline}
                    onClick={() => onOpen(chat.peerId)}
                />
            ))}
            {chats.length === 0 && <NoResults />}
        </motion.div>
    )
}

export default ChatList
