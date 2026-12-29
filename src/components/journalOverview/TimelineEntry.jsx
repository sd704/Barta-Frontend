import { Link, useLocation } from "react-router-dom";
import { Heart, MessageCircle, Share2, ArrowUpRight, Lock } from "lucide-react";
import cn from "../../utils/cn";
import { typeMeta, visibilityMeta, fmtDateTime } from "../../utils/journalMeta";

// compact -> collapsed to title while editing chapters, titleOnly -> locked preview of a paid journey
// onShare -> makes the share icon a button (copies the entry link); without it the icon is just decoration
// showVisibility -> icon after the date, so the author sees who can read the entry
const TimelineEntry = ({ entry, journalId, compact = false, titleOnly = false, showVisibility = false, onShare }) => {
    const visibility = showVisibility ? visibilityMeta[entry.visibility] : null;
    const meta = typeMeta[entry.type] ?? typeMeta.journal; // a teaser title comes without type and date
    const { date, time } = entry.date ? fmtDateTime(entry.date) : {};
    const Icon = meta.Icon;
    const big = entry.type === "milestone" || entry.type === "launch";
    const collapsed = compact || titleOnly;
    const { state } = useLocation(); // carries the "back to Library / Journal" target on to the entry page
    const commentCount = entry.commentCount ?? entry.comments?.length ?? 0;

    return (
        <div className="relative pl-11 medium:pl-16">
            {/* Node, opaque mask hides the timeline line behind it */}
            <div className={cn("absolute left-4.5 top-1 medium:left-6 grid -translate-x-1/2 place-items-center rounded-full bg-card", big ? "size-9" : "size-6")}>
                <div className={cn("grid size-full place-items-center rounded-full", meta.bg)}>
                    <Icon className={cn(meta.color, big ? "size-4" : "size-3")} strokeWidth={2.25} aria-hidden="true" />
                </div>
            </div>

            {/* Journal Entry Card */}
            <Link to={`/journal/${journalId}/entry/${entry.id}`} state={state}
                className={cn("group block rounded-xl bg-card shadow-soft transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-lift",
                    collapsed ? "px-4 py-3 medium:px-6" : "p-4 medium:p-6")}
            >

                {/* JOURNAL . JAN 8, 2024 . 10:30 AM */}
                <div className={cn("flex items-center justify-between gap-3 transition-all duration-500", collapsed ? "mb-1" : "mb-3")}>
                    <div className="flex items-center gap-2 min-w-0">
                        <span className={cn("micro", meta.color)}>{entry.type ? meta.label : "Entry"}</span>
                        {date && <>
                            <span className="size-0.5 rounded-full bg-muted/50 shrink-0" />
                            <span className="micro truncate">{date} · {time}</span>
                        </>}
                        {visibility && <>
                            <span className="size-0.5 rounded-full bg-muted/50 shrink-0" />
                            <span className="shrink-0 text-muted" title={visibility.label}>
                                <visibility.Icon className="size-3" aria-hidden="true" />
                                <span className="sr-only">{visibility.label}</span>
                            </span>
                        </>}
                    </div>
                    <ArrowUpRight className="size-4 text-muted opacity-0 group-hover:text-accent group-hover:opacity-100 pointer-coarse:opacity-100 transition-[color,opacity] shrink-0" aria-hidden="true" />
                </div>

                {/* Title */}
                <h4 className={cn("font-medium tracking-tight text-balance break-words text-ink transition-all duration-500 group-hover:text-accent", collapsed ? "text-base" : "text-lg")}>{entry.title}</h4>
                {titleOnly && (
                    <p className="micro mt-1 flex items-center gap-1.5">
                        <Lock className="size-3" aria-hidden="true" /> Subscribe to read
                    </p>
                )}

                {/* Body collapses with a grid-template-rows transition (0fr <-> 1fr) */}
                <div className={cn("grid transition-all duration-500 ease-out", collapsed ? "opacity-0" : "opacity-100")}
                    style={{ gridTemplateRows: collapsed ? "0fr" : "1fr" }} aria-hidden={collapsed}>
                    <div className="min-h-0 overflow-hidden">
                        <p className="mt-2 text-sm text-muted leading-relaxed text-pretty">{entry.preview}</p>

                        {/* Optional Cover Image */}
                        {entry.cover && (
                            <div className="mt-4 aspect-video overflow-hidden rounded-xl bg-page">
                                <img src={entry.cover} alt="" loading="lazy" className="size-full object-cover" />
                            </div>
                        )}

                        {/* Divider Line -> Border */}
                        <div className="mt-6 pt-4 border-t border-divider flex items-center justify-between gap-3 flex-wrap">

                            {/* Tags and Mood */}
                            <div className="flex items-center gap-2 flex-wrap">
                                {entry.tags.map((t) => (
                                    <span key={t} className="micro rounded-full bg-page px-3 py-1 text-ink-2">{t}</span>
                                ))}
                                {entry.mood && (<span className="micro">Mood · {entry.mood}</span>)}
                            </div>

                            {/* Likes, Comments, Share */}
                            <div className="flex items-center gap-4 text-muted">
                                <span className={cn("flex items-center gap-1.5 text-xs", entry.liked && "text-accent")} title={entry.liked ? "You liked this" : undefined}>
                                    <Heart className={cn("size-3.5", entry.liked && "fill-current")} aria-hidden="true" />
                                    <span className="font-mono tabular-nums">{entry.likes}</span>
                                    {entry.liked && <span className="sr-only">You liked this</span>}
                                </span>
                                <span className="flex items-center gap-1.5 text-xs">
                                    <MessageCircle className="size-3.5" aria-hidden="true" />
                                    <span className="font-mono tabular-nums">{commentCount}</span>
                                </span>
                                {onShare
                                    ? (
                                        // The card is a link: stop the click from opening the entry
                                        <button type="button" aria-label="Share Entry" title="Share Entry" tabIndex={collapsed ? -1 : 0}
                                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onShare(); }}
                                            className="relative grid place-items-center text-muted transition-colors hover:text-ink pointer-coarse:after:absolute pointer-coarse:after:-inset-3">
                                            <Share2 className="size-3.5" aria-hidden="true" />
                                        </button>
                                    )
                                    : <Share2 className="size-3.5" aria-hidden="true" />}
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default TimelineEntry;
