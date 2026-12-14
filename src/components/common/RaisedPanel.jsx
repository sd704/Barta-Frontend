import { motion } from "motion/react"
import cn from "../../utils/cn"
import CornerDots from "./CornerDots"

const PAD = { none: "", sm: "p-4", md: "p-5", lg: "p-5 medium:p-8" }

// Raised neumorphic panel (forms, auth, status, profile header), by default with a dot in each corner; rest goes to motion.div
const RaisedPanel = ({ size = "lg", dots = true, className, children, ...motionProps }) => {
    return (
        <motion.div className={cn("relative rounded-3xl bg-page shadow-raised-lg", PAD[size], className)} {...motionProps}>
            {dots && <CornerDots />}
            {children}
        </motion.div>
    )
}

export default RaisedPanel
