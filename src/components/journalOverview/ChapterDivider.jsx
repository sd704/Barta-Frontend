import { Lock, Globe } from "lucide-react";
import cn from "../../utils/cn";

// controls (owner only): { editing, isOwner, locked: {[chapterId]: true}, onRename, onToggleLock }
// The number tile centres on the timeline line: left-4.5 on phones, pl-1.5 for left-6 from medium
const ChapterDivider = ({ chapter, controls }) => {
    const locked = Boolean(controls?.locked[chapter.id]);
    return (
        <div className="relative my-12 flex flex-wrap items-center gap-4 medium:pl-1.5 scroll-mt-16" id={`c${Number(chapter.number)}`}>

            {/* Chapter 01 */}
            <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink">
                <span className="micro font-bold text-on-ink">{chapter.number}</span>
            </div>

            {/* Chapter Name */}
            <div className="min-w-0 flex-1">
                <div className="micro flex items-center gap-2">
                    Chapter {chapter.number}
                    {locked && <span className="flex items-center gap-1 text-accent"><Lock className="size-3" aria-hidden="true" /> Author only</span>}
                </div>
                {controls?.editing ? (
                    <input value={chapter.title} onChange={(e) => controls.onRename(chapter.id, e.target.value)} aria-label={`Chapter ${chapter.number} title`}
                        className="mt-1 w-full max-w-md rounded-full bg-page px-4 py-1 text-lg font-medium text-ink shadow-inset transition-shadow focus:shadow-inset-focus focus:outline-none" />
                ) : (
                    <h3 className="text-lg font-medium tracking-tight break-words text-ink">{chapter.title}</h3>
                )}
            </div>

            {/* Visible / Author only */}
            {controls?.isOwner && (
                <button type="button" onClick={() => controls.onToggleLock(chapter.id)} aria-pressed={locked}
                    className={cn("micro inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors pointer-coarse:min-h-11", locked
                        ? "border-ink bg-ink text-on-ink"
                        : "border-divider bg-card hover:border-muted hover:text-ink")}>
                    {locked ? <Lock className="size-3" aria-hidden="true" /> : <Globe className="size-3" aria-hidden="true" />}
                    {locked ? "Author only" : "Visible"}
                </button>
            )}
        </div>
    );
}

export default ChapterDivider;
