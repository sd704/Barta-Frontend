import cn from "../../utils/cn"

// Dot on the top right of an icon: orange, or solid white on an active (orange) nav key.
// The ring is the key's own colour, so the dot stands clear of the icon's lines.
// The parent is `relative`, and says "unread" in its own label: the dot itself is not announced.
const UnreadDot = ({ onAccent = false }) => (
    <span aria-hidden="true" className={cn("absolute -right-1 -top-1 size-2.5 rounded-full ring-2", onAccent ? "bg-white ring-accent" : "bg-accent ring-page")} />
)

export default UnreadDot
