import { useState, useMemo } from "react"
import { AnimatePresence } from "motion/react"
import { Outlet, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import useNetworkStatus from "../hooks/useNetworkStatus"
import SearchBar from "../components/common/SearchBar"
import LoadingDots from '../components/common/LoadingDots'
import InboxColumn from "../components/messages/InboxColumn"
import MessagesHeader from "../components/messages/MessagesHeader"
import OnlineStatusBar from "../components/messages/OnlineStatusBar"
import ChatFilterTabs from "../components/messages/ChatFilterTabs"
import ChatList from "../components/messages/ChatList"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import { useGetAllChatsQuery } from "../redux/api/chatApi"
import { getChatListStats, filterAndSortChats } from "../utils/chatListHelpers"

const FILTERS = ["ALL", "UNREAD", "GROUPS", "ARCHIVE"]

const Messages = () => {
    const { data: loggedInUser } = useGetLoggedInUserQuery()
    const loggedInUserId = loggedInUser?._id

    const presence = useSelector(s => s.presence ?? {})
    const selfOnline = presence[loggedInUserId]?.isOnline

    // Show online if network and socket are both connected
    const networkStatus = useNetworkStatus() && !!selfOnline

    const { data: chats = [], isLoading: isInboxLoading } = useGetAllChatsQuery(undefined, { skip: !loggedInUserId })
    const loading = isInboxLoading
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = useState("")
    const [activeTab, setActiveTab] = useState("ALL")
    const { onlineUserCount, unreadChatsCount } = useMemo(() => getChatListStats(chats, presence), [chats, presence])
    const filteredChats = useMemo(() => filterAndSortChats(chats, searchQuery, activeTab), [chats, searchQuery, activeTab])

    return (
        <div className="h-screen flex justify-center">
            <InboxColumn>
                <MessagesHeader />
                <OnlineStatusBar online={networkStatus} activeCount={onlineUserCount} unreadCount={unreadChatsCount} />
                <SearchBar className="mb-6 px-6" value={searchQuery} placeholder="Search chats..." onChange={setSearchQuery} />
                <ChatFilterTabs filters={FILTERS} active={activeTab} onChange={setActiveTab} />
                {loading ? <LoadingDots /> : <ChatList chats={filteredChats} presence={presence} onOpen={(peerId) => navigate(`/messages/${peerId}`)} />}
            </InboxColumn>

            <AnimatePresence mode="wait">
                {/* ChatWindow will render here */}
                {!loading && <Outlet />}
            </AnimatePresence>
        </div>
    )
}

export default Messages
