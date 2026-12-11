import { motion } from "motion/react"

// disabled swallows the click instead of using the native attribute, so it never reaches the card's own onClick
const TactileButton = ({ onClick, variant, icon, label, disabled = false }) => {
    const handleClick = (e) => {
        if (disabled) { e.stopPropagation(); return }
        onClick?.(e)
    }

    return (
        <motion.button
            type="button"
            aria-disabled={disabled}
            whileTap={disabled ? undefined : { scale: 0.90 }}
            onClick={handleClick}
            className={`rounded-xl px-3 py-2.5 flex items-center gap-2 text-xs font-bold font-mono ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
                ${variant === "primary"
                    ? "bg-orange-600 text-zinc-200 hover:bg-orange-500"
                    : "bg-zinc-300 text-zinc-900 hover:bg-[#C7C7C7]"
                }`}
            style={{ boxShadow: "3px 3px 6px #b8b8b8, -3px -3px 6px #f5f5f5" }}
        >
            {icon}
            {label && <span className="hidden sm:inline">{label}</span>}
        </motion.button>
    )
}

export default TactileButton
