import { motion } from "motion/react"
import GridBackground from "../common/GridBackground"

// Full-screen graph-paper background with the auth column centered on it
const AuthLayout = ({ children }) => {
    return (
        <GridBackground className="min-h-screen flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
                {children}
            </motion.div>
        </GridBackground>
    )
}

export default AuthLayout
