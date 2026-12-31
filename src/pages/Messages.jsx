import { useState, useMemo, Fragment } from "react"
import { AnimatePresence } from "motion/react"
import { useMatch, useNavigate, useOutlet } from "react-router-dom"
import { useSelector } from "react-redux"
import useNetworkStatus from "../hooks/useNetworkStatus"
import useMediaQuery, { BELOW_EXPANDED, COMPACT } from "../hooks/useMediaQuery"
import cn from "../utils/cn"
import SearchField from "../components/common/SearchField"
import LoadFailed from "../components/common/LoadFailed"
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

    // The nav bar keeps this list for its unread dot, so ask again on each visit: the socket does not report a changed name, picture or block
    const { data: loadedChats, error: inboxError, isLoading: isInboxLoading, isFetching: isInboxFetching, refetch: refetchInbox } = useGetAllChatsQuery(undefined, { skip: !loggedInUserId, refetchOnMountOrArgChange: true })
    const chats = useMemo(() => loadedChats ?? [], [loadedChats])
    const inboxFailed = Boolean(inboxError) && loadedChats === undefined // Chats already loaded stay when a refresh fails
    const loading = isInboxLoading
    const navigate = useNavigate()
    const activePeerId = useMatch("/messages/:uid")?.params.uid
    const outlet = useOutlet()
    const onePane = useMediaQuery(BELOW_EXPANDED)
    const compact = useMediaQuery(COMPACT)
    const showInbox = !onePane || !activePeerId
    const [searchQuery, setSearchQuery] = useState("")
    const [activeTab, setActiveTab] = useState("ALL")
    const { onlineUserCount, unreadChatsCount } = useMemo(() => getChatListStats(chats, presence), [chats, presence])
    const filteredChats = useMemo(() => filterAndSortChats(chats, searchQuery, activeTab), [chats, searchQuery, activeTab])

    return (
        // overflow-clip, not hidden: panes slide past the edges, and scrollIntoView must not be able to scroll this box
        // An open chat on a phone goes edge to edge, so the page gutter only applies to the inbox
        <div className={cn("h-dvh overflow-clip pb-(--tabbar-h) safe-top", !(compact && activePeerId) && "page-x")}>
            <div className="relative mx-auto flex h-full max-w-unit-2 justify-center">
                <AnimatePresence initial={false}>
                    {showInbox && <InboxColumn key="inbox" onePane={onePane}>
                        <MessagesHeader />
                        <OnlineStatusBar online={networkStatus} activeCount={onlineUserCount} unreadCount={unreadChatsCount} />
                        <SearchField className="mx-3 mb-6 @md:mx-6 xshort:mb-3" value={searchQuery} placeholder="Search chats..." onChange={setSearchQuery} />
                        <ChatFilterTabs filters={FILTERS} active={activeTab} onChange={setActiveTab} />
                        {loading
                            ? <div className="grid flex-1 place-items-center"><LoadingDots /></div>
                            : inboxFailed
                                ? <div className="grid min-h-0 flex-1 place-items-center overflow-y-auto px-3 py-4 @md:px-6 scrollbar-none">
                                    <LoadFailed title="Couldn't load chats" titleAs="h2" onRetry={refetchInbox} retrying={isInboxFetching} />
                                </div>
                                : <ChatList chats={filteredChats} presence={presence} activePeerId={activePeerId} filter={activeTab} searching={searchQuery.trim() !== ""} onOpen={(peerId) => navigate(`/messages/${peerId}`)} />}
                    </InboxColumn>}
                </AnimatePresence>

                {/* ChatWindow renders here; the keyed outlet keeps the closing chat mounted for its exit */}
                <AnimatePresence>
                    {!loading && outlet && <Fragment key="chat">{outlet}</Fragment>}
                </AnimatePresence>
            </div>
        </div>
    )
}

export default Messages
