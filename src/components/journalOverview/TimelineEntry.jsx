import { Link, useLocation } from "react-router-dom";
import { Heart, MessageCircle, Share2, ArrowUpRight, Lock } from "lucide-react";
import { typeMeta, fmtDateTime } from "../../utils/journalMeta";
import useComments from "../../hooks/useComments";

// compact -> collapsed to title while editing chapters, titleOnly -> locked preview of a paid journey
const TimelineEntry = ({ entry, journeySlug, compact = false, titleOnly = false }) => {
    const meta = typeMeta[entry.type];
    const { date, time } = fmtDateTime(entry.date);
    const Icon = meta.Icon;
    const big = entry.type === "milestone" || entry.type === "launch";
    const collapsed = compact || titleOnly;
    const { state } = useLocation(); // carries the "back to Library / Journal" target on to the entry page
    const { total: commentCount } = useComments(`entry:${journeySlug}:${entry.id}`, entry.comments);

    return (
        <div className="relative pl-12 sm:pl-16">
            {/* Node, white mask hides the timeline line behind it */}
            <div className={`absolute top-1 grid place-items-center rounded-full bg-white ${big ? "left-2 size-9" : "left-3.5 size-6"}`}>
                <div className={`grid size-full place-items-center rounded-full ${meta.bg}`}>
                    <Icon className={`${meta.color} ${big ? "size-4" : "size-3"}`} strokeWidth={2.25} />
                </div>
            </div>

            {/* Journal Entry Card */}
            <Link to={`/journal/${journeySlug}/entry/${entry.id}`} state={state}
                className={`group block bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] rounded-lg
                    transition-[transform,box-shadow,border-color,padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
                    hover:-translate-y-0.5 hover:border-black/14 hover:shadow-[0_2px_0_rgba(0,0,0,0.02),0_12px_28px_-12px_rgba(24,24,27,0.18)]
                    ${collapsed ? "px-5 py-3 sm:px-6" : "p-5 sm:p-6"}`}
            >

                {/* JOURNAL . JAN 8, 2024 . 10:30 AM */}
                <div className={`flex items-center justify-between gap-3 transition-[margin] duration-500 ${collapsed ? "mb-1" : "mb-3"}`}>
                    <div className="flex items-center gap-2 min-w-0">
                        <span className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase ${meta.color}`}>{meta.label}</span>
                        <span className="size-0.5 rounded-full bg-[#71717a]/50 shrink-0" />
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] truncate">{date} · {time}</span>
                    </div>
                    <ArrowUpRight className="size-4 text-[#71717a] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>

                {/* Title */}
                <h4 className={`font-medium tracking-tight text-balance transition-[font-size] duration-500 ${collapsed ? "text-base" : "text-lg"}`}>{entry.title}</h4>
                {titleOnly && (
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                        <Lock className="size-3" /> Subscribe to read
                    </p>
                )}

                {/* Body collapses with a grid-rows transition */}
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${collapsed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`} aria-hidden={collapsed}>
                    <div className="min-h-0 overflow-hidden">
                        <p className="mt-2 text-sm text-[#71717a] leading-relaxed text-pretty">{entry.preview}</p>

                        {/* Optional Cover Image */}
                        {entry.cover && (
                            <div className="mt-4 aspect-video overflow-hidden rounded-md bg-[#efeeea]">
                                <img src={entry.cover} alt="" loading="lazy" className="size-full object-cover" />
                            </div>
                        )}

                        {/* Divider Line -> Border */}
                        <div className="mt-5 pt-4 border-t border-black/8 flex items-center justify-between gap-3 flex-wrap">

                            {/* Tags and Mood */}
                            <div className="flex items-center gap-2 flex-wrap">
                                {entry.tags.map((t) => (
                                    <span key={t} className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-200 px-2 py-1 text-[#18181b]/70">{t}</span>
                                ))}
                                {entry.mood && (<span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Mood · {entry.mood}</span>)}
                            </div>

                            {/* Likes, Comments, Share */}
                            <div className="flex items-center gap-4 text-[#71717a]">
                                <span className="flex items-center gap-1.5 text-xs">
                                    <Heart className="size-3.5" />
                                    <span className="font-mono tabular-nums">{entry.likes}</span>
                                </span>
                                <span className="flex items-center gap-1.5 text-xs">
                                    <MessageCircle className="size-3.5" />
                                    <span className="font-mono tabular-nums">{commentCount}</span>
                                </span>
                                <Share2 className="size-3.5" />
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default TimelineEntry;
