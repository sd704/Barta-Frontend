import { useEffect, useRef } from "react";
import { Check, Lock, Pencil } from "lucide-react";
import { chapterWheelOffset } from "../../utils/journalEdits";

// Sticky chapter bar: links scroll to "#c<chapter no>", owner gets an "Edit chapters" / "Done" toggle
const ChapterNav = ({ chapters, locked, anchorFor, onChapterClick, isOwner, editing, onToggleEditing }) => {
    const navRef = useRef(null);

    // Vertical mouse wheel scrolls the chapter bar sideways
    useEffect(() => {
        const nav = navRef.current;
        if (!nav) return;
        const onWheel = (event) => {
            if (event.ctrlKey || nav.scrollWidth <= nav.clientWidth) return;
            const next = chapterWheelOffset(nav.scrollLeft, nav.scrollWidth, nav.clientWidth, event.deltaX, event.deltaY, event.deltaMode);
            if (next === nav.scrollLeft) return;
            event.preventDefault();
            nav.scrollLeft = next;
        };
        nav.addEventListener("wheel", onWheel, { passive: false });
        return () => nav.removeEventListener("wheel", onWheel);
    }, []);

    return (
        <nav aria-label="Chapters" className="sticky top-0 z-30 mt-16 -mx-5 sm:-mx-8 px-5 sm:px-8 py-3 bg-zinc-200/85 backdrop-blur-md border-y border-black/8">
            <div ref={navRef} className="flex items-center gap-1 overflow-x-auto overscroll-x-contain scrollbar-none">
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mr-3 shrink-0">Chapters</span>
                {chapters.map((ch) => (
                    <a key={ch.id} href={`#${anchorFor(ch)}`} onClick={(e) => onChapterClick(e, ch)}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase shrink-0 rounded-sm px-2.5 py-1.5 text-[#71717a] hover:text-orange-600 transition-colors">
                        {ch.number} · {ch.title}
                        {locked[ch.id] && <Lock className="size-3" />}
                    </a>
                ))}
                {isOwner && (
                    <button type="button" onClick={onToggleEditing} aria-pressed={editing}
                        className={`ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${editing
                            ? "bg-[#18181b] text-[#f4f3f0] border border-[#18181b]"
                            : "bg-zinc-100 text-[#71717a] border border-zinc-300 hover:border-zinc-500 hover:text-[#18181b]"
                            }`}>
                        {editing ? <Check className="size-3" /> : <Pencil className="size-3" />}
                        {editing ? "Done" : "Edit chapters"}
                    </button>
                )}
            </div>
        </nav>
    );
}

export default ChapterNav;
