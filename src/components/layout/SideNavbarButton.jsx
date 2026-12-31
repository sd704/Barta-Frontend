import { motion, AnimatePresence } from "motion/react"
import cn from "../../utils/cn"
import UnreadDot from "../common/UnreadDot"

// Nav key; while the rail is hovered or focused its label slides in to the right, plain text on the page
const SideNavbarButton = ({ icon: Icon, label, isActive, showLabel, unread = false, index = 0 }) => {
    return (
        <div className="relative flex items-center">
            <motion.div className={cn("grid size-12 place-items-center rounded-xl shadow-key transition-colors duration-200 short:size-10 xshort:size-9",
                isActive ? "bg-accent text-on-accent" : "bg-page text-muted hover:text-accent")}
                whileTap={{ scale: 0.90 }}
                whileHover={{ x: 2 }}>
                <span className="relative">
                    <Icon className="size-5" aria-hidden="true" />
                    {unread && <UnreadDot onAccent={isActive} />}
                </span>
            </motion.div>

            <NavLabel label={label} isActive={isActive} show={showLabel} index={index} />
        </div>
    )
}

// The sliding label, placed to the right of a relative parent
export const NavLabel = ({ label, isActive, show, index = 0 }) => {
    return (
        <AnimatePresence>
            {show && (
                <motion.span className={cn("absolute left-full ml-4 whitespace-nowrap text-sm font-medium",
                    isActive ? "text-accent" : "text-ink-2")}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0, transition: { duration: 0.2, delay: index * 0.02, ease: [0.16, 1, 0.3, 1] } }}
                    exit={{ opacity: 0, x: -8, transition: { duration: 0.12 } }}>
                    {label}
                </motion.span>
            )}
        </AnimatePresence>
    )
}

export default SideNavbarButton
