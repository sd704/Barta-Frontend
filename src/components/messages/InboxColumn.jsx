import { motion, useReducedMotion } from "motion/react"
import cn from "../../utils/cn"
import { DUR, EASE_OUT } from "../../utils/animations"

// Left column of /messages (1 unit); the open chat renders beside it, or replaces it when onePane (below expanded)
const InboxColumn = ({ onePane, children }) => {
    const reduceMotion = useReducedMotion()
    const away = reduceMotion ? { opacity: 0 } : { x: "-100%" }

    return (
        <motion.div className={cn("@container flex h-full w-full min-w-0 max-w-unit-1 flex-col", onePane && "absolute inset-0 mx-auto")}
            initial={onePane ? away : false} animate={{ opacity: 1, x: 0 }} exit={onePane ? away : undefined}
            transition={{ duration: DUR.enter, ease: EASE_OUT }}>
            {children}
        </motion.div>
    )
}

export default InboxColumn
