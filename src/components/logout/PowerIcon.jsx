import { Power } from "lucide-react"

// Pulses red while logging out
const PowerIcon = ({ active }) => {
    return <Power className={`h-8 w-8 transition-colors duration-300 ${active ? "text-[#DC2828] animate-pulse" : "text-zinc-700"}`} strokeWidth={1.5} />
}

export default PowerIcon
