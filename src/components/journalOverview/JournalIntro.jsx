import { visibilityMeta } from "../../utils/journalMeta";

const badgeCls = "micro rounded-full px-3 py-1";

// Cover, badges (category, status, visibility), title, author, description and the action buttons below
const JournalIntro = ({ journey, by, isOwner, actions }) => {
    const VisibilityIcon = visibilityMeta[journey.visibility].Icon;

    return (
        <>
            <div className="aspect-video overflow-hidden rounded-3xl bg-card">
                {journey.cover && <img src={journey.cover} alt="" width={1280} height={720} className="size-full object-cover" />}
            </div>

            {/* Project · Product, Status · active, Public */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className={`${badgeCls} bg-ink text-on-ink`}>Project · {journey.category}</span>
                <span className={`${badgeCls} bg-card`}>Status · {journey.status}</span>
                <span className={`${badgeCls} bg-page border border-faint inline-flex items-center gap-1.5`}>
                    <VisibilityIcon className="size-3" aria-hidden="true" />
                    {visibilityMeta[journey.visibility].label}
                </span>
            </div>

            <h1 className="mt-6 text-4xl medium:text-5xl font-medium tracking-tight text-balance break-words text-ink">{journey.title}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                <span className="micro grid size-6 place-items-center rounded-full border border-divider bg-card tracking-normal text-ink">{by.initials}</span>
                by <span className="font-medium text-ink">{by.fullName}</span>
                {isOwner && <span className="micro text-accent">· You</span>}
            </p>
            <p className="mt-4 text-lg medium:text-xl text-muted leading-snug max-w-2xl text-pretty">{journey.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
        </>
    );
}

export default JournalIntro;
