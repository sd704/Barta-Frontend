import { motion } from "motion/react"

const SPRING = { type: "spring", stiffness: 500, damping: 30 }

const ModeSwitch = ({ isOn, onToggle }) => {

    // "SIGNIN"/"LOGIN" toggle switch

    return (
        <button type="button" onClick={onToggle}
            className="relative h-10 w-22 cursor-pointer overflow-visible rounded-xl bg-page shadow-inset-deep pointer-coarse:h-11">
            <motion.div className="absolute top-1 left-1 z-20 size-8 rounded-lg bg-accent shadow-knob pointer-coarse:top-1.5"
                animate={{ x: isOn ? 48 : 0 }} transition={SPRING} />

            <motion.div className="absolute top-1 left-1 flex size-8 items-center justify-center pointer-coarse:top-1.5"
                animate={{ x: isOn ? 8 : 40 }} transition={SPRING}>
                <span className="font-mono text-xs text-faint">{isOn ? "SIGNIN" : "LOGIN"}</span>
            </motion.div>
        </button>
    )
}

export default ModeSwitch
