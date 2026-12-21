import { Link } from "react-router-dom";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { fmtDateTime } from "../../utils/journalMeta";

const BookmarkedEntryCard = ({ journey, entry }) => {
    return (
        <Link to={`/journal/${journey.id}/entry/${entry.id}`} state={{ backTo: "/library#bookmarks" }}
            className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-page shadow-raised medium:flex-row
                transition duration-200 ease-out-expo hover:-translate-y-0.5 hover:shadow-raised-hover">
            <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-card medium:aspect-auto medium:w-44 medium:self-stretch medium:min-h-44">
                {(entry.cover ?? journey.cover) && <img src={entry.cover ?? journey.cover} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-102" />}
            </div>
            <div className="min-w-0 flex-1 p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="micro text-info">{entry.type}</span>
                    <Bookmark className="size-3.5 shrink-0 text-info" fill="currentColor" aria-hidden="true" />
                </div>
                <h3 className="text-base font-medium leading-snug break-words text-ink group-hover:text-info transition-colors">{entry.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{entry.preview}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-divider pt-3">
                    <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-ink-2">{journey.title}</p>
                        <p className="truncate text-xs text-muted">by {journey.owner?.fullName ?? "You"}</p>
                        <p className="micro mt-1">{fmtDateTime(entry.date, "short", "UTC").date} · {entry.readingTime} min read</p>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-muted group-hover:text-info transition-colors" aria-hidden="true" />
                </div>
            </div>
        </Link>
    );
}

export default BookmarkedEntryCard;
