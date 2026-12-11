import { Link } from "react-router-dom";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { fmtDateTime } from "../../utils/journalMeta";

const BookmarkedEntryCard = ({ journey, entry }) => {
    return (
        <Link to={`/journal/${journey.slug}/entry/${entry.id}`} state={{ backTo: "/library#bookmarks" }}
            className="group flex h-full min-w-0 flex-col overflow-hidden rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] sm:flex-row
                transition-[transform,box-shadow,border-color] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]
                hover:-translate-y-0.5 hover:border-black/14 hover:shadow-[0_2px_0_rgba(0,0,0,0.02),0_12px_28px_-12px_rgba(24,24,27,0.18)]">
            <div className="aspect-video overflow-hidden bg-[#efeeea] sm:aspect-auto sm:w-36 sm:shrink-0">
                <img src={entry.cover ?? journey.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <div className="min-w-0 flex-1 p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]">{entry.type}</span>
                    <Bookmark className="size-3.5 shrink-0 text-[#007aff]" fill="currentColor" />
                </div>
                <h3 className="text-base font-medium leading-snug group-hover:text-[#007aff] transition-colors">{entry.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#71717a]">{entry.preview}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/8 pt-3">
                    <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-[#18181b]/80">{journey.title}</p>
                        <p className="truncate text-xs text-[#71717a]">by {journey.owner?.fullName ?? "You"}</p>
                        <p className="mt-1 font-mono text-[10px] text-[#71717a]">{fmtDateTime(entry.date, "short", "UTC").date} · {entry.readingTime} min read</p>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-[#71717a] group-hover:text-[#007aff] transition-colors" />
                </div>
            </div>
        </Link>
    );
}

export default BookmarkedEntryCard;
