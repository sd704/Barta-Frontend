import { BookOpen } from "lucide-react";

// Small journal card used inside rows.
// With a cover the image is flush: it fills the card's left edge top to bottom, no margin around it.
// Without a cover it falls back to an icon tile.
const JournalChip = ({ cover, title, sub, children }) => {
    return (
        <div className={`mt-3 inline-flex min-h-14 max-w-full items-stretch gap-3 overflow-hidden rounded-lg border border-[#DCD7CF] bg-[#FDFAF4]/60 pr-4 ${cover ? "" : "p-2"}`}>
            {cover ? (
                // Absolutely positioned image: it never changes the card's height, it only fills it
                <div className="relative w-14 shrink-0">
                    <img src={cover} alt="" className="absolute inset-0 size-full object-cover" />
                </div>
            ) : (
                <div className="grid h-12 w-12 shrink-0 place-items-center self-center rounded-md bg-[#F2EEE6] text-[#6B6159]"><BookOpen className="h-4 w-4" /></div>
            )}
            <div className={`min-w-0 self-center ${cover ? "py-2.5" : ""}`}>
                <p className="truncate font-serif text-[15px] text-[#201914]">{title}</p>
                {sub && <p className="truncate font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6B6159]">{sub}</p>}
                {children}
            </div>
        </div>
    );
}

export default JournalChip
