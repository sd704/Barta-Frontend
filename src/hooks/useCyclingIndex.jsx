import { useEffect, useState } from "react"

// Steps 0 → 1 → … → count-1 → 0 every `ms` while active; holds its last value otherwise
const useCyclingIndex = (active, { count = 3, ms = 500, initial = 2 } = {}) => {
    const [index, setIndex] = useState(initial)

    useEffect(() => {
        if (!active) return
        const interval = setInterval(() => setIndex(prev => (prev + 1) % count), ms)
        return () => clearInterval(interval)
    }, [active, count, ms])

    return index
}

export default useCyclingIndex
