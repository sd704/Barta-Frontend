import { useId } from "react"
import { motion } from "motion/react"
import cn from "../../utils/cn"
import { SPRING_PRESS } from "../../utils/animations"

const SIZES = {
    sm: "h-8 px-3 text-xs pointer-coarse:h-11",
    md: "h-9 px-4 text-sm pointer-coarse:h-11",
}

// Pill track with a sliding raised option. options: [{ value, label, Icon?, badge? }]
const Segmented = ({ options, value, onChange, label, size = "md", full = false, className }) => {
    const id = useId()

    return (
        <div role="group" aria-label={label}
            className={cn("inline-flex max-w-full select-none items-center gap-1 overflow-x-auto rounded-full bg-page p-1 shadow-inset scrollbar-none", full && "flex w-full", className)}>
            {options.map(o => {
                const active = o.value === value
                return (
                    <button key={o.value} type="button" aria-pressed={active} onClick={() => onChange(o.value)}
                        className={cn("relative shrink-0 whitespace-nowrap rounded-full font-medium transition-colors duration-200",
                            SIZES[size], full && "flex-1", active ? "text-ink" : "text-muted hover:text-ink")}>
                        {active && <motion.span layoutId={`segmented-${id}`} transition={SPRING_PRESS}
                            className="absolute inset-0 rounded-full bg-card shadow-sm" />}
                        <span className="relative inline-flex items-center justify-center gap-1.5">
                            {o.Icon && <o.Icon className="size-3.5" aria-hidden="true" />}
                            {o.label}
                            {o.badge !== undefined && o.badge !== null &&
                                <span className={cn("font-mono text-xs tabular-nums", active ? "text-accent" : "text-faint")}>{o.badge}</span>}
                        </span>
                    </button>
                )
            })}
        </div>
    )
}

export default Segmented
