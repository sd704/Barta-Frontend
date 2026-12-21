import { Heart, Bookmark, Share2, MessageCircle } from "lucide-react";
import cn from "../../utils/cn";

// hoverColor: the icon and its count take this colour on hover, same as the Feed article's actions
const FloatingDockButton = ({ Icon, children, active, onClick, activeColor, hoverColor, label, disabled = false }) => {
    return (
        <button type="button" onClick={onClick} aria-label={label} title={label} aria-pressed={disabled ? undefined : active} disabled={disabled}
            className={cn("flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 transition-colors pointer-coarse:min-h-11 pointer-coarse:min-w-11 disabled:cursor-default",
                active ? activeColor : cn("text-ink/80", !disabled && hoverColor))}>
            <Icon className={cn("size-4", active && "fill-current")} strokeWidth={2.25} aria-hidden="true" />
            {children}
        </button>
    );
}

// commentCount comes from the API, onComments scrolls to the discussion, onShare copies the entry's link.
// isAuthor: the author cannot like or bookmark their own entry, so both only show their counts
const FloatingDock = ({ entry, commentCount, onComments, onShare, liked, setLiked, saved, setSaved, isAuthor = false }) => {
    return (
        <div className="fixed above-strip left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 rounded-full border border-divider bg-card px-2 py-1.5 shadow-overlay backdrop-blur">
            {isAuthor ? (
                <FloatingDockButton label={`${entry.likes} ${entry.likes === 1 ? "like" : "likes"}`} Icon={Heart} disabled>
                    <span className="font-mono text-xs tabular-nums">{entry.likes}</span>
                </FloatingDockButton>
            ) : (
                <FloatingDockButton label="Like" active={liked} onClick={() => setLiked((v) => !v)} Icon={Heart} activeColor="text-accent" hoverColor="hover:text-accent">
                    <span className="font-mono text-xs tabular-nums">{entry.likes + (liked ? 1 : 0)}</span>
                </FloatingDockButton>
            )}
            <span className="h-4 w-px bg-divider" />
            <FloatingDockButton label="Comments" Icon={MessageCircle} onClick={onComments} hoverColor="hover:text-success">
                <span className="font-mono text-xs tabular-nums">{commentCount}</span>
            </FloatingDockButton>
            <span className="h-4 w-px bg-divider" />
            {isAuthor ? (
                <FloatingDockButton label={`${entry.bookmarks} ${entry.bookmarks === 1 ? "bookmark" : "bookmarks"}`} Icon={Bookmark} disabled>
                    <span className="font-mono text-xs tabular-nums">{entry.bookmarks}</span>
                </FloatingDockButton>
            ) : (
                <FloatingDockButton label="Bookmark" active={saved} onClick={() => setSaved((v) => !v)} Icon={Bookmark} activeColor="text-info" hoverColor="hover:text-info" />
            )}
            <span className="h-4 w-px bg-divider" />
            <FloatingDockButton label="Share Entry" Icon={Share2} onClick={onShare} hoverColor="hover:text-ink" />
        </div>
    )
}

export default FloatingDock;
