import { Link } from "react-router-dom";
import TagList from "./TagList";
import cn from "../../utils/cn";

// Right column from lg up: mood, tags and the journey the entry belongs to; linkState is passed to the journey link.
// compact: the same details as a strip inside the main column, shown below lg only (showTags off where the tags are already listed)
const EntryMarginalia = ({ entry, journey, linkState, compact = false, showTags = true, className }) => {
    if (compact) return <CompactMarginalia entry={entry} journey={journey} linkState={linkState} showTags={showTags} className={className} />;

    return (
        <aside className="hidden large:block">
            <div className="sticky top-16 space-y-6">
                <div>
                    <div className="label mb-2">Mood</div>
                    <div className="text-sm font-medium text-ink">{entry.mood}</div>
                </div>

                {entry.tags.length > 0 && (
                    <div>
                        <div className="label mb-2">Tags</div>
                        <TagList tags={entry.tags} />
                    </div>
                )}

                <div className="pt-6 border-t border-divider">
                    <div className="label mb-3">From journey</div>
                    <Link to={`/journal/${journey.slug}`} state={linkState} className="group block">
                        <div className="mb-3 aspect-video overflow-hidden rounded-xl bg-card">
                            {journey.cover && <img src={journey.cover} alt={`${journey.title} cover`} className="size-full object-cover transition-transform duration-300 group-hover:scale-102" />}
                        </div>
                        <div className="text-sm font-medium text-ink group-hover:text-accent transition-colors">{journey.title}</div>
                        <div className="micro mt-1">{journey.entryCount} entries</div>
                    </Link>
                </div>
            </div>
        </aside>
    );
}

const CompactMarginalia = ({ entry, journey, linkState, showTags, className }) => {
    const tags = showTags && entry.tags.length > 0;
    return (
        <aside aria-label="About this entry" className={cn("flex flex-col gap-6 border-t border-divider pt-6 large:hidden", className)}>
            {(entry.mood || tags) && (
                <div className="flex flex-wrap gap-x-12 gap-y-6">
                    {entry.mood && (
                        <div>
                            <div className="label mb-2">Mood</div>
                            <div className="text-sm font-medium text-ink">{entry.mood}</div>
                        </div>
                    )}
                    {tags && (
                        <div className="min-w-0">
                            <div className="label mb-2">Tags</div>
                            <TagList tags={entry.tags} />
                        </div>
                    )}
                </div>
            )}

            <Link to={`/journal/${journey.slug}`} state={linkState} className="group flex items-center gap-4">
                <div className="aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-card">
                    {journey.cover && <img src={journey.cover} alt="" className="size-full object-cover" />}
                </div>
                <div className="min-w-0">
                    <div className="label mb-1">From journey</div>
                    <div className="text-sm font-medium break-words text-ink transition-colors group-hover:text-accent">{journey.title}</div>
                    <div className="micro mt-1">{journey.entryCount} entries</div>
                </div>
            </Link>
        </aside>
    );
}

export default EntryMarginalia;
