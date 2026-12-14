import { motion, useReducedMotion } from "motion/react"
import cn from "../../utils/cn"
import useMediaQuery, { BELOW_EXPANDED } from "../../hooks/useMediaQuery"
import { DUR, EASE_OUT } from "../../utils/animations"

// Right column of /messages (1 unit) beside the inbox. Below expanded it replaces the inbox at full width and slides in from the right
const ChatWindow = ({ children }) => {
    const onePane = useMediaQuery(BELOW_EXPANDED)
    const reduceMotion = useReducedMotion()
    const fade = { opacity: 0 }

    const motionProps = onePane
        ? { initial: reduceMotion ? fade : { x: "100%" }, exit: reduceMotion ? fade : { x: "100%" }, transition: { duration: DUR.enter, ease: EASE_OUT } }
        : { initial: reduceMotion ? fade : { opacity: 0, x: -100 }, transition: { duration: 0.3 } }

    return (
        <motion.div className={cn("@container flex h-full w-full min-w-0 flex-col safe-bottom", onePane ? "absolute inset-0" : "max-w-unit-1")}
            animate={{ opacity: 1, x: 0 }} {...motionProps}>
            {children}
        </motion.div>
    )
}

export default ChatWindow
