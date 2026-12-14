import { Power } from "lucide-react"
import cn from "../../utils/cn"

// Pulses red while logging out
const PowerIcon = ({ active }) => {
    return <Power className={cn("size-8 transition-colors duration-300", active ? "animate-pulse text-danger-strong" : "text-ink-2")} strokeWidth={1.5} aria-hidden="true" />
}

export default PowerIcon
