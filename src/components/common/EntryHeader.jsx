import { motion } from "motion/react";
import { fadeUp } from "../../utils/animations";
import { typeMeta, visibilityMeta, fmtDateTime } from "../../utils/journalMeta";

// Type + visibility badges, title, date, preview and the author row; actions sit at the right of the author row.
// The entry page renders it as the page <h1> and fades it in; the feed shows several, so it uses <h2> and no animation
const EntryHeader = ({ entry, by, actions, as: Heading = "h1", animate = true, timeZone }) => {
    const { date, time } = fmtDateTime(entry.date, "long", timeZone);
    const VisIcon = visibilityMeta[entry.visibility].Icon;

    return (
        <motion.header className="mb-12" {...(animate ? fadeUp() : {})}>
            <div className="flex items-center gap-2 flex-wrap mb-6">
                {entry.type && (
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm text-[#f4f3f0] px-2 py-1" style={{ backgroundColor: typeMeta[entry.type]?.bg2 ?? "#18181b" }}>
                        {entry.type}
                    </span>
                )}
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-200 border border-zinc-400 px-2 py-1 text-zinc-500 inline-flex items-center gap-1.5">
                    <VisIcon className="size-3" />
                    {visibilityMeta[entry.visibility].label}
                </span>
            </div>

            <Heading className="text-3xl sm:text-5xl font-medium tracking-tight text-balance leading-[1.1]">{entry.title}</Heading>
            <span className="mt-3 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{date} · {time}</span>
            <p className="mt-5 text-lg text-[#71717a] leading-snug text-pretty">{entry.preview}</p>

            <div className="mt-8 pt-6 border-t border-black/8 flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-full bg-[#efeeea] border border-black/8">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">{by.initials}</span>
                </div>
                <div>
                    <div className="text-sm font-medium">{by.fullName}</div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{entry.readingTime} min read</div>
                </div>
                {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
            </div>
        </motion.header>
    );
}

export default EntryHeader;
