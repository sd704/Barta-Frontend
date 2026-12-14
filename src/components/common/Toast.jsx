import { motion } from "motion/react"
import { User, X } from 'lucide-react'
import IconButton from "./IconButton"

const Toast = ({ showPfp = true, hasPfp = false, pfp, text, onClose, addCloseBtn = false }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], }}
            className="w-full rounded-2xl bg-page shadow-raised medium:w-auto">

            <div className="flex items-center medium:min-w-80 justify-between gap-4 px-4 py-3">
                <div className="flex items-center gap-3">
                    {showPfp && <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-inset">
                        {hasPfp ? (
                            <img src={pfp} alt="" className="size-full object-cover" />
                        ) : (
                            <User className="size-5 text-accent" aria-hidden="true" />
                        )}
                    </div>}

                    <p className="font-mono text-sm text-accent">{text}</p>
                </div>

                {addCloseBtn && <IconButton icon={X} label="Close" variant="ghost" size="sm" onClick={onClose} className="text-faint hover:bg-transparent hover:text-ink-2" />}

            </div>
        </motion.div>
    )
}

export default Toast
