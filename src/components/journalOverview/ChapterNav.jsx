import { useEffect, useRef } from "react";
import { Check, Lock, Pencil } from "lucide-react";
import { chapterWheelOffset } from "../../utils/journalEdits";
import cn from "../../utils/cn";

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
        <nav aria-label="Chapters" className="sticky top-0 z-30 mt-8 large:mt-16 -mx-4 px-4 py-3 bg-page/85 backdrop-blur-md border-y border-divider">
            <div ref={navRef} className="flex items-center gap-1 overflow-x-auto overscroll-x-contain scrollbar-none">
                <span className="micro mr-3 shrink-0">Chapters</span>
                {chapters.map((ch) => (
                    <a key={ch.id} href={`#${anchorFor(ch)}`} onClick={(e) => onChapterClick(e, ch)}
                        className="micro inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors hover:text-accent pointer-coarse:min-h-11">
                        {ch.number} · {ch.title}
                        {locked[ch.id] && <Lock className="size-3" aria-hidden="true" />}
                    </a>
                ))}
                {isOwner && (
                    <button type="button" onClick={onToggleEditing} aria-pressed={editing}
                        className={cn("micro ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors pointer-coarse:min-h-11", editing
                            ? "border-ink bg-ink text-on-ink"
                            : "border-divider bg-card hover:border-muted hover:text-ink")}>
                        {editing ? <Check className="size-3" aria-hidden="true" /> : <Pencil className="size-3" aria-hidden="true" />}
                        {editing ? "Done" : "Edit chapters"}
                    </button>
                )}
            </div>
        </nav>
    );
}

export default ChapterNav;
