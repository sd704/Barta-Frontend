import { motion } from "motion/react"
import { useState, useRef } from "react"
import { Send, Paperclip, Smile, Mic } from "lucide-react"
import { getSocket } from "../../utils/socket"
import cn from "../../utils/cn"
import IconButton from "../common/IconButton"

const MESSAGE_TEXT_MAX = 100 // Same limit as the backend.
const TYPING_REFRESH_MS = 2000 // Resend "typing" this often. Must stay under the receiver's 3 second timer
const TYPING_STOP_MS = 1000 // No key for this long means "stopped typing"

const ChatInputBox = ({ onSend, targetUserId }) => {
    const [message, setMessage] = useState("")
    const [isRecording, setIsRecording] = useState(false)
    const typingTimeoutRef = useRef(null)
    const lastTypingSentRef = useRef(0)

    const handleSend = () => {
        if (message.trim()) {
            onSend(message)
            setMessage("")
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const handleTyping = () => {
        const socket = getSocket()

        // The server checks access on every typing event, so send one every 2 seconds, not one per key
        const now = Date.now()
        if ((now - lastTypingSentRef.current) >= TYPING_REFRESH_MS) {
            socket.emit("typing", { targetUserId, status: true })
            lastTypingSentRef.current = now
        }

        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current)
        }

        typingTimeoutRef.current = setTimeout(() => {
            socket.emit("typing", { targetUserId, status: false })
            lastTypingSentRef.current = 0
        }, TYPING_STOP_MS)
    }

    const handleOnChange = (e) => {
        setMessage(e.target.value.slice(0, MESSAGE_TEXT_MAX))
        handleTyping()
    }

    // No auto-grow: Shift+Enter is the only way to get a second line
    const isMultiline = message.includes("\n")

    return (
        <div className="px-3 py-4 sticky bottom-0 @md:px-6 xshort:py-2">
            <div className="flex items-end gap-2">

                {/* Action Buttons; the narrowest phones rely on the keyboard's emoji key */}
                <div className="flex shrink-0 gap-2 pb-1">
                    <IconButton icon={Paperclip} label="Attach File" disabled className="rounded-xl" />
                    <IconButton icon={Smile} label="Add Emoji" disabled className="hidden rounded-xl @xs:inline-grid" />
                </div>

                {/* Input Field */}
                <textarea
                    value={message}
                    onChange={handleOnChange}
                    onKeyDown={handleKeyPress}
                    placeholder="TYPE MESSAGE..."
                    rows={1}
                    maxLength={MESSAGE_TEXT_MAX}
                    className={cn("w-full min-w-0 max-h-30 resize-none border-none bg-page px-4 py-3 font-mono text-sm text-ink outline-none placeholder:text-faint shadow-inset transition-shadow duration-200 focus:shadow-inset-focus",
                        isMultiline ? "rounded-2xl" : "rounded-full")}
                />

                {/* Send/Record Button */}
                {message.trim() ? (
                    <IconButton icon={Send} label="Send Message" variant="accent" size="lg" iconClassName="size-4.5"
                        initial={{ scale: 0 }} animate={{ scale: 1 }} whileTap={{ scale: 0.9 }}
                        onClick={handleSend} />
                ) : (
                    <IconButton label="Voice Message" size="lg" active={isRecording}
                        className={isRecording ? "shadow-inset-deep" : undefined}
                        whileTap={{ scale: 0.9 }}
                        onPointerDown={() => setIsRecording(true)}
                        onPointerUp={() => setIsRecording(false)}
                        onPointerLeave={() => setIsRecording(false)}
                        onPointerCancel={() => setIsRecording(false)}>
                        <motion.div
                            animate={{ scale: isRecording ? [1, 1.2, 1] : 1 }}
                            transition={{ repeat: isRecording ? Infinity : 0, duration: 1 }}>
                            <Mic className="size-4.5" aria-hidden="true" />
                        </motion.div>
                    </IconButton>
                )}
            </div>
        </div>
    )
}

export default ChatInputBox