import { Heart, Bookmark, Share2, MessageCircle } from "lucide-react";
import cn from "../../utils/cn";

// hoverColor: the icon and its count take this colour on hover, same as the Feed article's actions
const FloatingDockButton = ({ Icon, children, active, onClick, activeColor, hoverColor, label }) => {
    return (
        <button type="button" onClick={onClick} aria-label={label} title={label} aria-pressed={active}
            className={cn("flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 transition-colors pointer-coarse:min-h-11 pointer-coarse:min-w-11",
                active ? activeColor : cn("text-ink/80", hoverColor))}>
            <Icon className={cn("size-4", active && "fill-current")} strokeWidth={2.25} aria-hidden="true" />
            {children}
        </button>
    );
}

// commentCount comes from the live comment store, onComments scrolls to the discussion
// onShare copies the entry's link
const FloatingDock = ({ entry, commentCount, onComments, onShare, liked, setLiked, saved, setSaved }) => {
    return (
        <div className="fixed above-strip left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 rounded-full border border-divider bg-card px-2 py-1.5 shadow-overlay backdrop-blur">
            <FloatingDockButton label="Like" active={liked} onClick={() => setLiked((v) => !v)} Icon={Heart} activeColor="text-accent" hoverColor="hover:text-accent">
                <span className="font-mono text-xs tabular-nums">{entry.likes + (liked ? 1 : 0)}</span>
            </FloatingDockButton>
            <span className="h-4 w-px bg-divider" />
            <FloatingDockButton label="Comments" Icon={MessageCircle} onClick={onComments} hoverColor="hover:text-success">
                <span className="font-mono text-xs tabular-nums">{commentCount ?? entry.comments.length}</span>
            </FloatingDockButton>
            <span className="h-4 w-px bg-divider" />
            <FloatingDockButton label="Bookmark" active={saved} onClick={() => setSaved((v) => !v)} Icon={Bookmark} activeColor="text-info" hoverColor="hover:text-info" />
            <span className="h-4 w-px bg-divider" />
            <FloatingDockButton label="Share Entry" Icon={Share2} onClick={onShare} hoverColor="hover:text-ink" />
        </div>
    )
}

export default FloatingDock;
