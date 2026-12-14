import { BookOpen } from "lucide-react";

// Small journal card used inside rows.
// With a cover the image is flush: it fills the card's left edge top to bottom, no margin around it.
// Without a cover it falls back to an icon tile.
const JournalChip = ({ cover, title, sub, children }) => {
    return (
        <div className={`mt-3 inline-flex max-w-full items-stretch gap-3 overflow-hidden rounded-xl border border-divider bg-card ${cover ? "min-h-14 pr-4" : "p-4"}`}>
            {cover ? (
                // Absolutely positioned image: it never changes the card's height, it only fills it
                <div className="relative w-14 shrink-0">
                    <img src={cover} alt="" className="absolute inset-0 size-full object-cover" />
                </div>
            ) : (
                <div className="grid size-12 shrink-0 place-items-center self-center rounded-lg bg-page text-muted"><BookOpen className="size-4" aria-hidden="true" /></div>
            )}
            <div className={`min-w-0 self-center ${cover ? "py-3" : ""}`}>
                <p className="truncate font-serif text-base text-ink">{title}</p>
                {sub && <p className="micro truncate tracking-widest">{sub}</p>}
                {children}
            </div>
        </div>
    );
}

export default JournalChip
