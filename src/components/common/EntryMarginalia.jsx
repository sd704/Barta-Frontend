import { Link } from "react-router-dom";
import TagList from "./TagList";

const labelCls = "font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]";

// Right column from lg up: mood, tags and the journey the entry belongs to; linkState is passed to the journey link
const EntryMarginalia = ({ entry, journey, linkState }) => {
    return (
        <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
                <div>
                    <div className={`${labelCls} mb-2`}>Mood</div>
                    <div className="text-sm font-medium">{entry.mood}</div>
                </div>

                {entry.tags.length > 0 && (
                    <div>
                        <div className={`${labelCls} mb-2`}>Tags</div>
                        <TagList tags={entry.tags} />
                    </div>
                )}

                <div className="pt-6 border-t border-black/8">
                    <div className={`${labelCls} mb-3`}>From journey</div>
                    <Link to={`/journal/${journey.slug}`} state={linkState} className="group block">
                        <div className="aspect-video rounded-md overflow-hidden bg-[#efeeea] border border-black/8 mb-3">
                            {journey.cover && <img src={journey.cover} alt={`${journey.title} cover`} className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />}
                        </div>
                        <div className="text-sm font-medium group-hover:text-[#ff5c35] transition-colors">{journey.title}</div>
                        <div className={`${labelCls} mt-1`}>{journey.entryCount} entries</div>
                    </Link>
                </div>
            </div>
        </aside>
    );
}

export default EntryMarginalia;
