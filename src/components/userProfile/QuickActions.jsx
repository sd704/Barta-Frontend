import { Heart, Users } from 'lucide-react'

const ITEM = "flex h-full select-none items-center gap-2 transition-colors duration-200 hover:text-accent"

// Liked / Tagged shortcuts grouped in one raised strip, not wired up yet. Same height as the Grid / List Segmented next to it.
const QuickActions = () => {
    return (
        <div className="flex h-11 items-center gap-4 rounded-full bg-page px-5 font-mono text-sm text-muted shadow-raised pointer-coarse:h-13">
            <button type="button" className={ITEM}><Heart className="size-4" aria-hidden="true" /><span>Liked</span></button>
            <div className="h-4 w-px bg-divider" aria-hidden="true" />
            <button type="button" className={ITEM}><Users className="size-4" aria-hidden="true" /><span>Tagged</span></button>
        </div>
    )
}

export default QuickActions
