import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Folder } from "lucide-react";
import cn from "../../utils/cn";
import { fadeUp } from "../../utils/animations";

// One journey's bookmarks; closed it previews two entries, open it spans the full row
const BookmarkFolderCard = ({ journey, items, index, isOpen, onToggle }) => {
    return (
        <motion.div layout {...fadeUp(index)}
            className={cn("overflow-hidden rounded-2xl bg-page shadow-raised", isOpen && "col-span-full")}>
            <button type="button" onClick={onToggle} className="group flex w-full items-center gap-4 p-5 text-left">
                <div className="relative size-14 shrink-0">
                    <div className="absolute inset-0 translate-x-1.5 -translate-y-1.5 rounded-xl bg-card border border-divider" />
                    {journey.cover
                        ? <img src={journey.cover} alt="" className="relative size-14 rounded-xl object-cover border border-divider" />
                        : <div className="relative grid size-14 place-items-center rounded-xl bg-page border border-divider text-muted"><Folder className="size-5" aria-hidden="true" /></div>}
                </div>
                <div className="min-w-0 flex-1">
                    <div className="micro mb-1 flex items-center gap-1.5 text-info"><Folder className="size-3" aria-hidden="true" /> {journey.category}</div>
                    <h3 className="truncate font-medium text-ink transition-colors duration-200 group-hover:text-accent">{journey.title}</h3>
                    <p className="truncate text-xs text-muted">by {journey.owner?.fullName ?? "You"}</p>
                    <p className="micro">{items.length} bookmarked {items.length === 1 ? "entry" : "entries"}</p>
                </div>
                <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
            </button>
            <ul className="border-t border-divider">
                <AnimatePresence initial={false}>
                    {(isOpen ? items : items.slice(0, 2)).map(({ entry }) => (
                        <motion.li key={entry.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                            <Link to={`/journal/${journey.id}/entry/${entry.id}`} state={{ backTo: "/library#bookmarks" }} className="group flex items-center justify-between gap-3 px-5 py-3 hover:bg-card transition-colors">
                                <span className="truncate text-sm text-ink group-hover:text-info transition-colors">{entry.title}</span>
                                <span className="micro shrink-0">{entry.type}</span>
                            </Link>
                        </motion.li>
                    ))}
                </AnimatePresence>
                {!isOpen && items.length > 2 && <li className="micro px-5 py-2">+{items.length - 2} more</li>}
            </ul>
        </motion.div>
    );
}

export default BookmarkFolderCard;
