import { useEffect, useState } from "react"
import { getSocket } from "../utils/socket"

// The sender repeats "typing" about every 2 seconds, so this only runs out if the sender stops without a "stopped" event
const TYPING_TIMEOUT_MS = 3000

const useChatTyping = (targetUserId) => {
    const [isTyping, setIsTyping] = useState(false)

    useEffect(() => {
        setIsTyping(false) // rest when user changes the chat user

        const socket = getSocket()
        let timer = null

        const handleTyping = ({ userId, status }) => {
            if (userId !== targetUserId) return

            clearTimeout(timer)
            setIsTyping(status === true)

            // Closed tab or dropped socket never sends status false, so clear it ourselves
            if (status === true) {
                timer = setTimeout(() => setIsTyping(false), TYPING_TIMEOUT_MS)
            }
        }

        socket.on("typing", handleTyping)
        return () => {
            clearTimeout(timer)
            socket.off("typing", handleTyping)
        }
    }, [targetUserId])

    return isTyping
}

export default useChatTyping

