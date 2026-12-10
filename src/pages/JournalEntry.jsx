import { useMemo, useRef, useState } from "react";
import { useParams, Link, useLocation } from 'react-router-dom'
import { useSelector } from "react-redux";
import { motion } from "motion/react";
import { ArrowLeft, Lock } from "lucide-react";
import { journeyBySlug, author } from "../components/journeyComponents/JourneyData";
import { typeMeta, visibilityMeta, fmtDateTime, backLinkFor } from "../components/journeyComponents/journeyMeta";
import PrevNextCard from "../components/journeyComponents/PrevNextCard";
import CommentsSection from "../components/journeyComponents/CommentsSection";
import FloatingDock from "../components/journeyComponents/FloatingDock";
import MarkdownBody from "../components/journeyComponents/MarkdownBody";
import EntryEditDialog from "../components/journeyComponents/EntryEditDialog";
import DeleteEntryDialog from "../components/journeyComponents/DeleteEntryDialog";
import ReadingProgress from "../components/journeyComponents/ReadingProgress";
import JourneyNotFound from "../components/journeyComponents/JourneyNotFound";
import useEditedJourney from "../hooks/useEditedJourney";
import useJourneyAccess from "../hooks/useJourneyAccess";
import useComments from "../hooks/useComments";

const JournalEntry = () => {
    const { jid, eid } = useParams()
    const base = journeyBySlug(jid);
    const deleted = useSelector(s => Boolean(s.journal.deleted[jid]));
    const edited = useSelector(s => s.journal.journeys[jid]);
    // Check the edited copy, so an entry deleted this session is gone
    if (!base || deleted || !(edited ?? base).entries.some(e => e.id === eid)) return <JourneyNotFound what="Entry" />;
    return <EntryGate key={`${jid}:${eid}`} base={base} entryId={eid} />;
}

// Locked page for paid / approval-only journeys
const EntryGate = ({ base, entryId }) => {
    const journey = useEditedJourney(base);
    const entry = journey.entries.find(e => e.id === entryId);
    const { access } = useJourneyAccess(journey);

    if (access === "full") return <EntryContent journey={journey} entry={entry} />;

    const paid = access === "titles";
    return (
        <div className="h-screen w-screen overflow-y-scroll">
            <main className="mx-auto max-w-xl px-5 py-24 text-center">
                <div className="mx-auto mb-5 grid size-14 place-items-center rounded-sm bg-[#18181b] text-[#f4f3f0]"><Lock className="size-6" /></div>
                <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-orange-600">{journey.title}</div>
                <h1 className="mt-2 text-2xl font-medium tracking-tight">{paid ? entry.title : "This entry is hidden"}</h1>
                <p className="mt-3 text-sm text-[#71717a]">{paid ? "Subscribe once for $5 to read every entry, forever." : "Only followers approved by the author can read entries."}</p>
                <div className="mt-8 flex justify-center gap-3">
                    <Link to={`/journal/${journey.slug}`} className="rounded-sm bg-zinc-100 px-4 py-2 text-sm font-medium border border-zinc-300 hover:border-zinc-500 transition-colors">Back to journey</Link>
                    {paid && <Link to={`/journal/${journey.slug}/subscribe`} className="rounded-sm bg-[#18181b] px-4 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Subscribe · $5</Link>}
                </div>
            </main>
        </div>
    );
}

const EntryContent = ({ journey, entry }) => {
    const scrollRef = useRef(null);
    const commentsRef = useRef(null);

    const { date, time } = fmtDateTime(entry.date, "long");
    const VisIcon = visibilityMeta[entry.visibility].Icon;
    const by = journey.owner ?? author;
    const { state } = useLocation();
    const back = backLinkFor(state, journey);

    const commentScope = `entry:${journey.slug}:${entry.id}`;
    const { total: commentCount } = useComments(commentScope, entry.comments);
    const commentsAllowed = entry.commentsAllowed !== false && journey.commentsAllowed !== false;

    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);

    const flatEntries = useMemo(() =>
        journey.chapters
            .flatMap(c => c.entries)
            .map(id => journey.entries.find(e => e.id === id))
            .filter(e => Boolean(e)),
        [journey],
    );
    const idx = flatEntries.findIndex((e) => e.id === entry.id);
    const prev = idx > 0 ? flatEntries[idx - 1] : null;
    const next = idx >= 0 && idx < flatEntries.length - 1 ? flatEntries[idx + 1] : null;

    return (
        <div ref={scrollRef} className="h-screen w-screen overflow-y-scroll">

            {/* Reading progress bar */}
            <ReadingProgress containerRef={scrollRef} />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-12 py-12">
                <article className="min-w-0 max-w-[68ch] mx-auto lg:mx-0 w-full">

                    {/* Back Links */}
                    <nav className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-10">
                        <ArrowLeft className="size-3" />
                        <Link to={back.to} className="hover:text-[#18181b] transition-colors">{back.label}</Link>
                        <span>/</span>
                        <Link to={`/journal/${journey.slug}`} state={state} className="hover:text-[#18181b] transition-colors truncate max-w-[40ch]">{journey.title}</Link>
                    </nav>

                    <motion.header className="mb-12" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                        <div className="flex items-center gap-2 flex-wrap mb-6">
                            {entry.type in typeMeta && (
                                <span
                                    className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm text-[#f4f3f0] px-2 py-1"
                                    style={{ backgroundColor: typeMeta[entry.type].bg2 }}
                                >
                                    {entry.type}
                                </span>
                            )}
                            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-200 border border-zinc-400 px-2 py-1 text-zinc-500 inline-flex items-center gap-1.5">
                                <VisIcon className="size-3" />
                                {visibilityMeta[entry.visibility].label}
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-balance leading-[1.1]">{entry.title}</h1>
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

                            {/* Edit + delete entry (owner only), right aligned */}
                            <div className="ml-auto flex items-center gap-2">
                                <EntryEditDialog journey={journey} entry={entry} />
                                <DeleteEntryDialog journey={journey} entry={entry} />
                            </div>
                        </div>
                    </motion.header>

                    {entry.cover && (
                        <div className="mb-12 aspect-video overflow-hidden rounded-lg border border-black/8 bg-[#efeeea]">
                            <img src={entry.cover} alt="" loading="lazy" className="size-full object-cover" />
                        </div>
                    )}

                    {/* Entry Body */}
                    <MarkdownBody>{entry.body}</MarkdownBody>

                    {/* Prev / Next */}
                    <div className="mt-24 pt-10 border-t border-black/8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <PrevNextCard side="prev" entry={prev} slug={journey.slug} />
                        <PrevNextCard side="next" entry={next} slug={journey.slug} />
                    </div>

                    {/* Comments */}
                    <div ref={commentsRef} className="scroll-mt-6">
                        {commentsAllowed
                            ? <CommentsSection scope={commentScope} base={entry.comments} />
                            : <p className="mt-16 border-t border-black/8 pt-8 text-sm text-[#71717a]">Comments are not allowed on this entry.</p>}
                    </div>
                </article>

                {/* Marginalia */}
                <aside className="hidden lg:block">
                    <div className="sticky top-24 space-y-6">
                        <div>
                            <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-2">Mood</div>
                            <div className="text-sm font-medium">{entry.mood}</div>
                        </div>

                        {/* Tags -> Top right Corner */}
                        {entry.tags.length > 0 && (
                            <div>
                                <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-2">Tags</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {entry.tags.map(t => (
                                        <span key={t} className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-100 px-2 py-1 text-[#18181b]/70">{t}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Cover Image with Title -> below tags */}
                        <div className="pt-6 border-t border-black/8">
                            <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-3">From journey</div>
                            <Link to={`/journal/${journey.slug}`} state={state} className="group block">
                                <div className="aspect-video rounded-md overflow-hidden bg-[#efeeea] border border-black/8 mb-3">
                                    {journey.cover && <img src={journey.cover} alt="" className="size-full object-cover" />}
                                </div>
                                <div className="text-sm font-medium group-hover:text-[#ff5c35] transition-colors">{journey.title}</div>
                                <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mt-1">{journey.entryCount} entries</div>
                            </Link>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Floating action rail */}
            <FloatingDock entry={entry} commentCount={commentCount} liked={liked} setLiked={setLiked} saved={saved} setSaved={setSaved}
                onComments={() => commentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} />
        </div>
    );
}

export default JournalEntry
