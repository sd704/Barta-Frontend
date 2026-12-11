import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Folder } from "lucide-react";
import { fadeUp } from "../../utils/animations";

// One journey's bookmarks; closed it previews two entries, open it spans the full row
const BookmarkFolderCard = ({ journey, items, index, isOpen, onToggle }) => {
    return (
        <motion.div layout {...fadeUp(index)}
            className={`rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] ${isOpen ? "sm:col-span-2 lg:col-span-3" : ""}`}>
            <button type="button" onClick={onToggle} className="flex w-full items-center gap-4 p-4 text-left">
                <div className="relative size-14 shrink-0">
                    <div className="absolute inset-0 translate-x-1.5 -translate-y-1.5 rounded-md bg-zinc-200 border border-black/8" />
                    <img src={journey.cover} alt="" className="relative size-14 rounded-md object-cover border border-black/8" />
                </div>
                <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]"><Folder className="size-3" /> {journey.category}</div>
                    <h3 className="truncate font-medium">{journey.title}</h3>
                    <p className="truncate text-xs text-[#71717a]">by {journey.owner?.fullName ?? "You"}</p>
                    <p className="font-mono text-[10px] text-[#71717a]">{items.length} bookmarked {items.length === 1 ? "entry" : "entries"}</p>
                </div>
                <ChevronDown className={`size-4 shrink-0 text-[#71717a] transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            <ul className="border-t border-black/8">
                <AnimatePresence initial={false}>
                    {(isOpen ? items : items.slice(0, 2)).map(({ entry }) => (
                        <motion.li key={entry.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                            <Link to={`/journal/${journey.slug}/entry/${entry.id}`} state={{ backTo: "/library#bookmarks" }} className="group flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-zinc-200 transition-colors">
                                <span className="truncate text-sm group-hover:text-[#007aff] transition-colors">{entry.title}</span>
                                <span className="shrink-0 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{entry.type}</span>
                            </Link>
                        </motion.li>
                    ))}
                </AnimatePresence>
                {!isOpen && items.length > 2 && <li className="px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">+{items.length - 2} more</li>}
            </ul>
        </motion.div>
    );
}

export default BookmarkFolderCard;
