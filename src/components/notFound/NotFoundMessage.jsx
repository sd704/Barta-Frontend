import { motion } from 'motion/react'

// Explanation fades in after the card, the error code after that
const NotFoundMessage = () => {
    return (
        <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-center max-w-md mt-12">
                <p className="font-mono text-sm text-[#666] leading-relaxed tracking-wide">
                    The content you're looking for has drifted into the void.
                    It might have been deleted, moved, or never existed.
                </p>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.6 }}
                className="font-mono text-[10px] text-[#999] tracking-widest uppercase mt-6">
                ERR_404_SOCIAL_MEDIA_APP
            </motion.div>
        </>
    )
}

export default NotFoundMessage
