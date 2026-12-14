import { motion } from "motion/react";
import cn from "../../utils/cn";
import { fadeUp } from "../../utils/animations";
import { typeMeta, visibilityMeta, fmtDateTime } from "../../utils/journalMeta";

// Type + visibility badges, title, date, preview and the author row; actions sit at the right of the author row.
// The entry page renders it as the page <h1> and fades it in; the feed shows several, so it uses <h2> and no animation
const EntryHeader = ({ entry, by, actions, as: Heading = "h1", animate = true, timeZone }) => {
    const { date, time } = fmtDateTime(entry.date, "long", timeZone);
    const VisIcon = visibilityMeta[entry.visibility].Icon;

    return (
        <motion.header className="mb-8" {...(animate ? fadeUp() : {})}>
            <div className="flex items-center gap-2 flex-wrap mb-6">
                {entry.type && (
                    <span className={cn("micro rounded-full px-3 py-1 text-on-ink", typeMeta[entry.type]?.solid ?? "bg-ink")}>
                        {entry.type}
                    </span>
                )}
                <span className="micro inline-flex items-center gap-1.5 rounded-full border border-faint bg-page px-3 py-1">
                    <VisIcon className="size-3" aria-hidden="true" />
                    {visibilityMeta[entry.visibility].label}
                </span>
            </div>

            <Heading className="text-3xl medium:text-5xl font-medium tracking-tight text-balance break-words leading-tight text-ink">{entry.title}</Heading>
            <span className="micro mt-3 block">{date} · {time}</span>
            <p className="mt-6 text-lg text-muted leading-snug text-pretty">{entry.preview}</p>

            <div className="mt-8 pt-6 border-t border-divider flex items-center gap-3">
                <div className="grid size-9 shrink-0 place-items-center rounded-full border border-divider bg-card">
                    <span className="micro text-ink">{by.initials}</span>
                </div>
                <div className="min-w-0">
                    <div className="text-sm font-medium text-ink">{by.fullName}</div>
                    <div className="micro">{entry.readingTime} min read</div>
                </div>
                {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
            </div>
        </motion.header>
    );
}

export default EntryHeader;
