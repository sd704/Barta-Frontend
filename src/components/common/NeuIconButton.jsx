import { motion } from "motion/react"

const SIZES = {
    md: { box: "w-10 h-10", icon: 20, shadow: "6px 6px 12px rgba(0,0,0,0.15), -4px -4px 10px rgba(255,255,255,0.7)" },
    sm: { box: "w-9 h-9", icon: 16, shadow: "5px 5px 10px rgba(0,0,0,0.15), -4px -4px 8px rgba(255,255,255,0.7)" },
}

// Square raised icon button of the chat / messages headers
const NeuIconButton = ({ Icon, label, onClick, size = "md" }) => {
    const s = SIZES[size]
    return (
        <motion.button type="button" aria-label={label} onClick={onClick} whileTap={{ scale: 0.95 }} style={{ boxShadow: s.shadow }}
            className={`${s.box} shrink-0 bg-zinc-200 rounded-xl flex items-center justify-center cursor-pointer text-zinc-700 hover:text-orange-600`}>
            <Icon size={s.icon} />
        </motion.button>
    )
}

export default NeuIconButton
