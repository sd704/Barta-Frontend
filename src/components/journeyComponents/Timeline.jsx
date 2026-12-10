import { Lock, EyeOff } from "lucide-react";
import ChapterDivider from "./ChapterDivider"
import TimelineEntry from "./TimelineEntry"

// access: "full" | "titles" (first 3 titles per chapter) | "hidden" (skeleton only)
const Timeline = ({ journey, chapters = journey.chapters, controls, access = "full" }) => {
    return (
        <div className="relative">

            {/* Line connecting the nodes */}
            <div className="absolute left-6.5 top-2 bottom-0 w-px bg-zinc-400" />

            {chapters.map((chapter) => {
                const entries = chapter.entries
                    .map((id) => journey.entries.find((e) => e.id === id))
                    .filter((e) => Boolean(e));
                return (
                    <div key={chapter.id}>

                        {/* Chapter 01 Planning */}
                        <ChapterDivider chapter={chapter} controls={controls} />

                        <div className={`space-y-8 sm:space-y-10 transition-opacity ${controls?.locked[chapter.id] ? "opacity-60" : ""}`}>
                            {access === "hidden" ? (
                                <HiddenEntries count={entries.length} label="Approved followers only" />
                            ) : access === "titles" ? (
                                <>
                                    {entries.slice(0, 3).map((e) => <TimelineEntry key={e.id} entry={e} journeySlug={journey.slug} titleOnly />)}
                                    <HiddenEntries count={entries.length - 3} label="Subscribers only" />
                                </>
                            ) : (
                                entries.map((e) => <TimelineEntry key={e.id} entry={e} journeySlug={journey.slug} compact={controls?.editing} />)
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
        <div className="relative pl-12 sm:pl-16">
            <div className="absolute left-3.5 top-3 grid size-6 place-items-center rounded-full bg-white">
                <div className="grid size-full place-items-center rounded-full bg-zinc-200">
                    <Lock className="size-3 text-[#71717a]" />
                </div>
            </div>
            <div className="space-y-2 rounded-lg border border-dashed border-zinc-400 bg-zinc-100 p-4">
                {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                    <div key={i} className="h-3 rounded-full bg-zinc-200" style={{ width: `${80 - i * 18}%` }} />
                ))}
                <p className="flex items-center gap-1.5 pt-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                    <EyeOff className="size-3" /> {count} hidden {count === 1 ? "entry" : "entries"} · {label}
                </p>
            </div>
        </div>
    );
}

export default Timeline;
