import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { useRef, useMemo } from "react"
import { RotateCw } from "lucide-react"
import ChatWindow from "../components/chat/ChatWindow"
import ChatHeader from "../components/chat/ChatHeader"
import MessagesViewport from "../components/chat/MessagesViewport"
import ChatUserNotFound from "../components/chat/ChatUserNotFound"
import MessageThread from "../components/chat/MessageThread"
import EmptyChat from "../components/chat/EmptyChat"
import ChatInputBox from "../components/chat/ChatInputBox"
import ConnectNotice from "../components/chat/ConnectNotice"
import LoadingDots from '../components/common/LoadingDots'
import Button from "../components/common/Button"
import LoadFailed from "../components/common/LoadFailed"
import { getSocket } from "../utils/socket"
import addDateSeparators from '../utils/addDateSeparators'
import { isNotFound } from "../utils/apiError"
import { useGetLoggedInUserQuery, useGetUserByIdQuery } from "../redux/api/userApi"
import { useGetChatsQuery } from "../redux/api/chatApi"
import useChatTyping from "../hooks/useChatTyping"
import useMarkMsgsAsSeen from "../hooks/useMarkMsgsAsSeen"
import useScrollToBottom from "../hooks/useScrollToBottom"

const Chat = () => {
    const navigate = useNavigate()
    const { uid: targetUserId } = useParams()
    const { data: loggedInUser } = useGetLoggedInUserQuery()
    const loggedInUserId = loggedInUser?._id

    const { currentData: loadedPerson, isFetching: userIsFetching, error: personError, refetch: refetchPerson } = useGetUserByIdQuery(targetUserId, {
        skip: (!targetUserId || !loggedInUser)
    })
    const { currentData: chat, isFetching: msgsIsFetching, error: chatError, refetch: refetchChat } = useGetChatsQuery(targetUserId, {
        skip: (!targetUserId || !loggedInUser)
    })
    // A retry or a refresh is not "loading": what is on screen stays meanwhile
    const loading = (userIsFetching && !loadedPerson && !personError) || (msgsIsFetching && chat === undefined && !chatError)
    // A 404 only means there is no conversation yet. Messages already loaded stay when a refresh fails
    const messagesFailed = Boolean(chatError) && !isNotFound(chatError) && chat === undefined

    const personMissing = isNotFound(personError)
    const person = personMissing ? undefined : loadedPerson
    const personFailed = Boolean(personError) && !personMissing && !person // Any other error says nothing about the person

    const retryPerson = () => {
        refetchPerson()
        if (chatError) refetchChat()
    }

    const messages = chat?.messages ?? []
    const hasHistory = messages.length > 0
    const isUnknown = !loading && personMissing && hasHistory // Profile 404 means they blocked us, or the account is gone. History still opens as Unknown User.
    const userNotFound = !loading && personMissing && !hasHistory && !messagesFailed
    const isBlocked = Boolean(person?.connectionData?.blockedByMe)
    const isConnected = person?.connectionData?.status === "accepted"
    const isConnectionOk = Boolean(person) && isConnected && !isBlocked
    const fullName = isUnknown ? "Unknown User" : person?.fullName
    const connectPrompt = person && !isBlocked && !isConnected
        ? `Connect with ${person.firstName} to ${hasHistory ? "continue this conversation" : "start a conversation"}`
        : ""

    const timeLine = useMemo(() => addDateSeparators(messages), [messages])
    const messagesEndRef = useRef(null)

    const chatId = chat?.chatId
    const EMPTY = {}
    const chatUserPresence = useSelector(s => s.presence[targetUserId] ?? EMPTY)

    const handleSendMessage = (text) => {
        const socket = getSocket()
        socket.emit("sendMessage", { targetUserId, text })
    }

    // Handles typing indicator
    const isTyping = useChatTyping(targetUserId)

    // Marks messages as seen when the user views them
    useMarkMsgsAsSeen(targetUserId, messages, chatId, loading)

    // Auto-scrolls to bottom when new messages arrive
    useScrollToBottom(messages, isTyping, messagesEndRef, loading)

    // Same rule as the input box: the profile exists, they are friends, and nobody is blocked
    const typingName = isTyping && isConnectionOk ? person?.firstName : null

    /*
        loading -> <LoadingDots />
        profile 404 and no history -> User Not Found
        profile 404 and history -> Unknown User, messages, no status
        profile failed (not a 404) -> "Couldn't load this profile" with Retry, in place of the messages or of the input when there is history
        I blocked them -> BLOCKED, messages, no input
        messages failed (not a 404) -> "Couldn't load messages" with Retry, no input
        not accepted, no history -> "start a conversation"
        not accepted, with history -> messages plus "continue this conversation"
        accepted -> messages and the input
    */
    return (
        <ChatWindow key={targetUserId}>
            <ChatHeader
                userExists={Boolean(person) || isUnknown}
                isUnknown={isUnknown}
                isConnectionOk={isConnectionOk}
                isConnected={isConnected}
                isBlocked={isBlocked}
                fullName={fullName}
                uid={targetUserId}
                isOnline={!isUnknown && chatUserPresence?.isOnline}
                lastSeen={chatUserPresence?.lastSeen}
                avatar={person?.pfp}
                onBack={() => navigate("/messages")}
            />

            <MessagesViewport>
                {loading ? <div className="grid flex-1 place-items-center"><LoadingDots /></div>
                    : userNotFound ? <ChatUserNotFound />
                        : hasHistory ? <MessageThread timeLine={timeLine} loggedInUserId={loggedInUserId} typingName={typingName} endRef={messagesEndRef} />
                            : personFailed ? <div className="grid size-full place-items-center"><LoadFailed title="Couldn't load this profile" onRetry={retryPerson} retrying={userIsFetching} /></div>
                                : messagesFailed ? <div className="grid size-full place-items-center"><LoadFailed title="Couldn't load messages" onRetry={refetchChat} retrying={msgsIsFetching} /></div>
                                    : <EmptyChat prompt={connectPrompt} />}
            </MessagesViewport>

            {isConnectionOk && !messagesFailed && <ChatInputBox onSend={handleSendMessage} targetUserId={targetUserId} />}
            {!loading && hasHistory && connectPrompt && <ConnectNotice text={connectPrompt} />}
            {!loading && hasHistory && personFailed && <div className="flex flex-wrap items-center justify-center gap-3 px-3 py-4 @md:px-6">
                <p role="status" className="font-mono text-sm tracking-wide text-ink-2">Couldn't load this profile.</p>
                <Button size="sm" icon={RotateCw} disabled={userIsFetching} onClick={retryPerson}>{userIsFetching ? "Retrying…" : "Retry"}</Button>
            </div>}
        </ChatWindow>
    )
}

export default Chat
