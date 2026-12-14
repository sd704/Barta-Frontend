import { motion } from "motion/react"
import cn from "../../utils/cn"
import { TAP } from "../../utils/animations"

// Row of raised mono pills, the active one orange. options: [{ value, label, count? }]
// One row that scrolls sideways when it doesn't fit; the padding keeps the raised shadows from being clipped by the scroll box
const FilterPills = ({ options, value, onChange, label, className }) => {
    return (
        <div role="group" aria-label={label}
            className={cn("-m-2 flex select-none gap-3 overflow-x-auto p-2 scrollbar-none *:shrink-0", className)}>
            {options.map(o => {
                const active = o.value === value
                return (
                    <motion.button key={o.value} type="button" aria-pressed={active} onClick={() => onChange(o.value)} whileTap={TAP}
                        className={cn("inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 font-mono text-sm shadow-raised-sm transition-colors duration-200 pointer-coarse:h-11",
                            active ? "bg-accent text-on-accent" : "bg-page text-muted hover:text-ink")}>
                        {o.label}
                        {o.count !== undefined && o.count !== null &&
                            <span className={cn("tabular-nums", active ? "text-on-accent/80" : "text-faint")}>{o.count}</span>}
                    </motion.button>
                )
            })}
        </div>
    )
}

export default FilterPills
