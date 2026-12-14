import { motion } from "motion/react"
import GridBackground from "../common/GridBackground"
import { panelEnter } from "../../utils/animations"

// Full-screen graph-paper background with the auth column centered on it
const AuthLayout = ({ children }) => {
    return (
        <GridBackground className="grid min-h-dvh place-items-center px-(--gutter) safe-top safe-bottom">
            <motion.div {...panelEnter} className="my-8 w-full max-w-md short:my-3">
                {children}
            </motion.div>
        </GridBackground>
    )
}

export default AuthLayout
