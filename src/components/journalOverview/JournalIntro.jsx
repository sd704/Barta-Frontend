import { visibilityMeta } from "../../utils/journalMeta";

const badgeCls = "font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm px-2 py-1";

// Cover, badges (category, status, visibility), title, author, description and the action buttons below
const JournalIntro = ({ journey, by, isOwner, actions }) => {
    const VisibilityIcon = visibilityMeta[journey.visibility].Icon;

    return (
        <>
            <div className="aspect-video overflow-hidden rounded-lg bg-[#efeeea]">
                {journey.cover && <img src={journey.cover} alt="" width={1280} height={720} className="size-full object-cover" />}
            </div>

            {/* Project · Product, Status · active, Public */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className={`${badgeCls} bg-[#18181b] text-zinc-100`}>Project · {journey.category}</span>
                <span className={`${badgeCls} bg-zinc-200 border border-zinc-400 text-zinc-500`}>Status · {journey.status}</span>
                <span className={`${badgeCls} bg-zinc-200 border border-zinc-400 text-zinc-500 inline-flex items-center gap-1.5`}>
                    <VisibilityIcon className="size-3" />
                    {visibilityMeta[journey.visibility].label}
                </span>
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl font-medium tracking-tight text-balance">{journey.title}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-[#71717a]">
                <span className="grid size-6 place-items-center rounded-full bg-zinc-100 border border-black/8 font-mono text-[8px] font-semibold">{by.initials}</span>
                by <span className="font-medium text-[#18181b]">{by.fullName}</span>
                {isOwner && <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-orange-600">· You</span>}
            </p>
            <p className="mt-4 text-lg sm:text-xl text-[#71717a] leading-snug max-w-2xl text-pretty">{journey.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
        </>
    );
}

export default JournalIntro;
