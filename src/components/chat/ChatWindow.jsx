import { motion } from "motion/react"

// Right column of /messages, slides in from the inbox
const ChatWindow = ({ children }) => {
    return (
        <motion.div className="w-2xl h-screen flex flex-col"
            initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.3 }}>
            {children}
        </motion.div>
    )
}

export default ChatWindow
