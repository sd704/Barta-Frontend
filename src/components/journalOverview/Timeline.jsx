import { Lock, EyeOff } from "lucide-react";
import ChapterDivider from "./ChapterDivider"
import TimelineEntry from "./TimelineEntry"

// access: "full" | "titles" (first 3 titles per chapter) | "hidden" (skeleton only)
// chapter.entries holds the entries this reader may see, chapter.hiddenCount the rest
// onShareEntry(entry): the share icon on a full entry card
const Timeline = ({ journey, chapters = journey.chapters, controls, access = "full", onShareEntry }) => {
    return (
        <div className="relative">

            {/* Line connecting the nodes; nodes centre on it with the same left and -translate-x-1/2 */}
            <div className="absolute left-4.5 top-2 bottom-0 w-px bg-faint medium:left-6" />

            {chapters.map((chapter) => {
                const entries = chapter.entries
                    .map((id) => journey.entries.find((e) => e.id === id))
                    .filter((e) => Boolean(e));
                const hidden = chapter.hiddenCount ?? 0;
                return (
                    <div key={chapter.id}>

                        {/* Chapter 01 Planning */}
                        <ChapterDivider chapter={chapter} controls={controls} />

                        <div className={`space-y-8 transition-opacity ${controls?.locked[chapter.id] ? "opacity-60" : ""}`}>
                            {access === "hidden" ? (
                                <HiddenEntries count={hidden} label="Approved followers only" />
                            ) : access === "titles" ? (
                                <>
                                    {entries.map((e) => <TimelineEntry key={e.id} entry={e} journalId={journey.id} titleOnly />)}
                                    <HiddenEntries count={hidden} label="Subscribers only" />
                                </>
                            ) : (
                                <>
                                    {entries.map((e) => <TimelineEntry key={e.id} entry={e} journalId={journey.id} compact={controls?.editing} onShare={onShareEntry && (() => onShareEntry(e))} />)}
                                    <HiddenEntries count={hidden} label="Not shared with you" />
                                </>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

const HiddenEntries = ({ count, label }) => {
    if (count <= 0) return null;
    return (
        <div className="relative pl-11 medium:pl-16">
            <div className="absolute left-4.5 top-3 medium:left-6 grid size-6 -translate-x-1/2 place-items-center rounded-full bg-card">
                <div className="grid size-full place-items-center rounded-full bg-page">
                    <Lock className="size-3 text-muted" aria-hidden="true" />
                </div>
            </div>
            <div className="space-y-2 rounded-xl border border-dashed border-faint bg-card p-4">
                {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                    <div key={i} className="h-3 rounded-full bg-page" style={{ width: `${80 - i * 18}%` }} />
                ))}
                <p className="micro flex items-center gap-1.5 pt-1">
                    <EyeOff className="size-3" aria-hidden="true" /> {count} hidden {count === 1 ? "entry" : "entries"} · {label}
                </p>
            </div>
        </div>
    );
}

export default Timeline;
