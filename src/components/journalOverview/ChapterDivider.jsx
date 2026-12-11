import { Lock, Globe } from "lucide-react";

// controls (owner only): { editing, isOwner, locked: {[chapterId]: true}, onRename, onToggleLock }
const ChapterDivider = ({ chapter, controls }) => {
    const locked = Boolean(controls?.locked[chapter.id]);
    return (
        <div className="relative my-12 flex flex-wrap items-center gap-5 pl-1 sm:pl-2 scroll-mt-20" id={`c${Number(chapter.number)}`}>

            {/* Chapter 01 */}
            <div className="grid size-9 shrink-0 place-items-center rounded-sm bg-zinc-900 text-[#f4f3f0]">
                <span className="font-mono text-[10px] font-bold">{chapter.number}</span>
            </div>

            {/* Chapter Name */}
            <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                    Chapter {chapter.number}
                    {locked && <span className="flex items-center gap-1 text-[#ff5c35]"><Lock className="size-3" /> Author only</span>}
                </div>
                {controls?.editing ? (
                    <input value={chapter.title} onChange={(e) => controls.onRename(chapter.id, e.target.value)} aria-label={`Chapter ${chapter.number} title`}
                        className="mt-1 w-full max-w-md rounded-sm bg-zinc-100 px-2 py-1 text-lg font-medium border border-zinc-300 hover:border-zinc-500 focus:border-zinc-500 focus:outline-none transition-colors" />
                ) : (
                    <h3 className="text-lg font-medium tracking-tight">{chapter.title}</h3>
                )}
            </div>

            {/* Visible / Author only */}
            {controls?.isOwner && (
                <button type="button" onClick={() => controls.onToggleLock(chapter.id)} aria-pressed={locked}
                    className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${locked
                        ? "bg-[#18181b] text-[#f4f3f0] border border-[#18181b]"
                        : "bg-zinc-100 text-[#71717a] border border-zinc-300 hover:border-zinc-500 hover:text-[#18181b]"
                        }`}>
                    {locked ? <Lock className="size-3" /> : <Globe className="size-3" />}
                    {locked ? "Author only" : "Visible"}
                </button>
            )}
        </div>
    );
}

export default ChapterDivider;
