import { motion } from 'motion/react'

// Explanation fades in after the panel, the error code after that
const NotFoundMessage = () => {
    return (
        <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="mt-12 max-w-md text-center short:mt-8">
                <p className="font-mono text-sm leading-relaxed tracking-wide text-muted">
                    The content you're looking for has drifted into the void.
                    It might have been deleted, moved, or never existed.
                </p>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.6 }}
                className="micro mt-6 tracking-widest text-faint">
                ERR_404_SOCIAL_MEDIA_APP
            </motion.div>
        </>
    )
}

export default NotFoundMessage
