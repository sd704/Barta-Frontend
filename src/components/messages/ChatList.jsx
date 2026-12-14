import { motion } from "motion/react"
import { Archive, CheckCheck, MessageCircle, Search, UsersRound } from "lucide-react"
import ChatItem from "./ChatItem"
import getDateLabel from "../../utils/getDateLabel"
import { getChatPreviewText } from "../../utils/chatListHelpers"
import EmptyState from "../common/EmptyState"

const variants = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.05 } } }

const EMPTY = {
    ALL: { icon: MessageCircle, title: "No conversations yet", message: "Chats with your connections will show up here." },
    UNREAD: { icon: CheckCheck, title: "All caught up", message: "You have no unread chats." },
    GROUPS: { icon: UsersRound, title: "No group chats", message: "Group chats you join will show up here." },
    ARCHIVE: { icon: Archive, title: "Nothing archived", message: "Chats you archive will be kept here." },
}

// Scrollable inbox; presence decides each peer's online dot, activePeerId marks the chat open beside it
// filter is the active tab, searching picks the "nothing matches" empty state
const ChatList = ({ chats, presence, activePeerId, filter, searching, onOpen }) => {
    return (
        <motion.div variants={variants} initial="initial" animate="animate" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3 py-4 @md:px-6 scrollbar-none">
            {chats.map(chat => (
                <ChatItem key={chat.chatId} userData={chat.peer}
                    message={getChatPreviewText(chat)}
                    time={getDateLabel(chat.messages.at(-1).createdAt, false)}
                    unread={chat.unread}
                    isOnline={!chat.peer?.isUnknown && presence[chat.peerId]?.isOnline}
                    active={chat.peerId === activePeerId}
                    onClick={() => onOpen(chat.peerId)}
                />
            ))}
            {chats.length === 0 && (
                <motion.div key={searching ? "search" : filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {searching
                        ? <EmptyState icon={Search} title="Nothing matches" message="Try another search." />
                        : <EmptyState {...EMPTY[filter]} />}
                </motion.div>
            )}
        </motion.div>
    )
}

export default ChatList
