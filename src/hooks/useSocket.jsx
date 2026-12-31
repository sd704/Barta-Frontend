import { useEffect, useRef } from "react"
import { reportNoAnswer } from "../utils/connection"
import { getSocket } from "../utils/socket"
import { useDispatch, useSelector } from "react-redux"
import { setPresence } from "../redux/presenceSlice"
import { appendMsg, updateMsgInInbox } from "../redux/cacheHelpers/chatCacheHelpers"
import { markMsgsSeen, markInboxItemSeen } from "../redux/cacheHelpers/msgSeenHelpers"
import { notificationUpserted, notificationsRemoved, notificationsRead } from "../redux/cacheHelpers/notificationCacheHelpers"
import baseApi from "../redux/api/baseApi"

const useSocket = (loggedInUserId) => {
    const dispatch = useDispatch()

    // We subscribe isOnline data using chatStore uids, so if a new chat is opened, that uid is not subscribed
    // So if new chat user is a friend, add to store to subscribe
    // We don't need to skip subscribe to online status of blocked users, Done on API lvl

    // We use useSelector instead of useGet.. so that we don't fetch here, useSelector is read-only
    const chats = useSelector(baseApi.endpoints.getAllChats.select(undefined))?.data ?? []
    const userIds = chats.map(c => c.peerId).filter(Boolean) // filter(Boolean) drops falsy values (undefined, null, 0, '')
    const userIdsRef = useRef([])

    useEffect(() => {
        if (!loggedInUserId) { return }

        const socket = getSocket()

        let hasConnected = false
        socket.connect()
        const onConnect = () => {
            socket.emit("joinRoom")
            // On a reconnect: fetch what was missed, and ask for online status again
            if (hasConnected) {
                dispatch(baseApi.util.invalidateTags(["Chats", "Notifications"]))
                if (userIdsRef.current.length) socket.emit("presence:subscribe", { userIds: userIdsRef.current })
            }
            hasConnected = true
        }
        socket.on("connect", onConnect)

        // A dropped connection, or the server closed it (logged out or deleted in another tab, or the token expired). Not our own disconnect
        const onDrop = (reason) => { if (reason !== "io client disconnect") reportNoAnswer() }
        socket.on("disconnect", onDrop)

        // Receiving msg from server
        const addMsgHandler = ({ chatId, lastMessage, receiver, connectionData }) => {
            const peerId = receiver._id
            const peer = { ...receiver, connectionData }
            dispatch(appendMsg({ peerId, chatId, lastMessage, loggedInUserId }))
            dispatch(updateMsgInInbox({ peerId, peer, chatId, lastMessage, loggedInUserId }))
        }
        socket.on("messageReceived", addMsgHandler)

        // Update messages as seen
        const msgSeenHandler = ({ receiverId: peerId, msgReceiverId, stringChatId: chatId, stringMessageIds: msgIds }) => {
            const counter = { readCount: 0 }

            // we sent reference of the obj, so modifying it will modify that obj
            dispatch(markMsgsSeen({ peerId, chatId, msgIds, msgReceiverId, loggedInUserId, counter }))
            dispatch(markInboxItemSeen({ peerId, chatId, msgIds, msgReceiverId, loggedInUserId, readCount: counter.readCount }))

            // Read in another tab or device: without that chat loaded here, the inbox can't tell how many, so it loads again
            if (msgReceiverId === loggedInUserId && counter.readCount < msgIds.length) {
                dispatch(baseApi.util.invalidateTags([{ type: 'Chats', id: 'LIST' }]))
            }
        }
        socket.on("msgSeenSuccess", msgSeenHandler)

        socket.on("connect_error", (err) => {
            console.log(err) // "INVALID_TOKEN"
        })

        const handlePresence = ({ uid, status, lastSeen }) => { dispatch(setPresence({ uid, isOnline: status, lastSeen })) }
        socket.on("presence:initial", handlePresence)
        socket.on("presence:update", handlePresence)

        const handleDisconnect = () => { dispatch(setPresence({ uid: loggedInUserId, isOnline: false })) }
        socket.on('disconnecting', handleDisconnect)
        socket.on('disconnect', handleDisconnect)

        // Notifications: a new or changed row, removed rows, rows marked read (also from other tabs)
        const notificationHandler = ({ notification }) => { if (notification) dispatch(notificationUpserted(notification)) }
        const notificationRemoveHandler = ({ ids }) => { dispatch(notificationsRemoved(ids)) }
        const notificationReadHandler = ({ ids, all, filter }) => { dispatch(notificationsRead({ ids, all, filter: filter ?? "all" })) }
        socket.on("notification:new", notificationHandler)
        socket.on("notification:update", notificationHandler)
        socket.on("notification:remove", notificationRemoveHandler)
        socket.on("notification:read", notificationReadHandler)

        // When component unloads, disconnect socket
        return () => {
            socket.off("connect", onConnect)
            socket.off("disconnect", onDrop)
            socket.off("messageReceived", addMsgHandler)
            socket.off("msgSeenSuccess", msgSeenHandler)
            socket.off("connect_error")
            socket.off("presence:initial", handlePresence)
            socket.off("presence:update", handlePresence)
            socket.off("disconnecting", handleDisconnect)
            socket.off("disconnect", handleDisconnect)
            socket.off("notification:new", notificationHandler)
            socket.off("notification:update", notificationHandler)
            socket.off("notification:remove", notificationRemoveHandler)
            socket.off("notification:read", notificationReadHandler)
            socket.disconnect()
        }
    }, [loggedInUserId])

    useEffect(() => {
        userIdsRef.current = userIds // for the reconnect handler above
        if (!userIds.length) return

        const socket = getSocket()
        socket.emit("presence:subscribe", { userIds })
    }, [userIds.join('|')])
    // we use join because without it userIds is a new array on every render (even if ids are same)
    // which will trigger useEffect() for no reason
}

export default useSocket