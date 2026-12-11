import { motion } from "motion/react"

const ProfileHeaderButton = ({ variant = 'default', onClickAction, disabled = false, children }) => {

    // Connect/Chat/Settings button on Profile page header

    return (
        <motion.button
            type="button"
            disabled={disabled}
            className={`px-6 py-2.5 rounded-xl cursor-pointer disabled:cursor-not-allowed ${variant === 'default' ? 'bg-zinc-200 text-zinc-900 hover:text-orange-600' : 'bg-orange-600 text-white hover:bg-orange-500'}`}
            style={{ boxShadow: "6px 6px 12px rgba(0,0,0,0.15), -4px -4px 10px rgba(255,255,255,0.7)" }}
            whileTap={disabled ? undefined : { scale: 0.90 }}
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: disabled ? 0.6 : 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            onClick={onClickAction}>
            {children}
        </motion.button>
    )
}

export default ProfileHeaderButton
