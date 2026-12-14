import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { useRef, useMemo } from "react"
import ChatWindow from "../components/chat/ChatWindow"
import ChatHeader from "../components/chat/ChatHeader"
import MessagesViewport from "../components/chat/MessagesViewport"
import ChatUserNotFound from "../components/chat/ChatUserNotFound"
import MessageThread from "../components/chat/MessageThread"
import EmptyChat from "../components/chat/EmptyChat"
import ChatInputBox from "../components/chat/ChatInputBox"
import ConnectNotice from "../components/chat/ConnectNotice"
import LoadingDots from '../components/common/LoadingDots'
import { getSocket } from "../utils/socket"
import addDateSeparators from '../utils/addDateSeparators'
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

    const { currentData: person, isFetching: userIsLoading, isError: personMissing } = useGetUserByIdQuery(targetUserId, {
        skip: (!targetUserId || !loggedInUser)
    })
    const { currentData: chat, isFetching: msgsIsLoading } = useGetChatsQuery(targetUserId, {
        skip: (!targetUserId || !loggedInUser)
    })
    const loading = userIsLoading || msgsIsLoading

    const messages = chat?.messages ?? []
    const hasHistory = messages.length > 0
    const isUnknown = !loading && personMissing && hasHistory // Profile 404 means they blocked us, or the account is gone. History still opens as Unknown User.
    const userNotFound = !loading && personMissing && !hasHistory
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
        I blocked them -> BLOCKED, messages, no input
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
                            : <EmptyChat prompt={connectPrompt} />}
            </MessagesViewport>

            {isConnectionOk && <ChatInputBox onSend={handleSendMessage} targetUserId={targetUserId} />}
            {!loading && hasHistory && connectPrompt && <ConnectNotice text={connectPrompt} />}
        </ChatWindow>
    )
}

export default Chat
