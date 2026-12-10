import { useEffect, useRef, useState } from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "motion/react";
import { Plus, Share2, ArrowLeft, Sparkles, Pencil, Check, Lock } from "lucide-react";
import ProgressRing from "../components/journeyComponents/ProgressRing"
import Timeline from "../components/journeyComponents/Timeline"
import CommentsSection from "../components/journeyComponents/CommentsSection";
import JournalEditDialog from "../components/journeyComponents/JournalEditDialog";
import DeleteJournalDialog from "../components/journeyComponents/DeleteJournalDialog";
import FollowControl from "../components/journeyComponents/FollowControl";
import FollowersButton from "../components/journeyComponents/FollowersButton";
import AccessBanner from "../components/journeyComponents/AccessBanner";
import ReadingProgress from "../components/journeyComponents/ReadingProgress";
import JourneyNotFound from "../components/journeyComponents/JourneyNotFound";
import { journeyBySlug, author, journalComments } from "../components/journeyComponents/JourneyData";
import { visibilityMeta, backLinkFor } from "../components/journeyComponents/journeyMeta";
import useEditedJourney from "../hooks/useEditedJourney";
import useJourneyAccess from "../hooks/useJourneyAccess";
import { applyJournalChanges, chapterWheelOffset } from "../utils/journalEdits";
import { journeySaved } from "../redux/journalSlice";

const JournalOverview = () => {
  const { jid } = useParams()
  const base = journeyBySlug(jid);
  const deleted = useSelector(s => Boolean(s.journal.deleted[jid]));
  if (!base || deleted) return <JourneyNotFound />;
  // key resets local state (chapter edits, follow) when moving between journeys
  return <JourneyView key={base.slug} base={base} />;
}

const JourneyView = ({ base }) => {
  const dispatch = useDispatch();
  const journey = useEditedJourney(base);
  const { relation, access, requestFollow, cancelRequest, approve } = useJourneyAccess(journey);

  const scrollRef = useRef(null);
  const chapterNav = useRef(null);

  const isOwner = !journey.owner;
  const approvedCount = useSelector(s => s.journal.approvedFollowers[journey.slug]?.length ?? 0); // pending followers approved this session
  const by = journey.owner ?? author;
  const VisibilityIcon = visibilityMeta[journey.visibility].Icon;

  const [following, setFollowing] = useState(false);
  const [editingChapters, setEditingChapters] = useState(false);
  const [locked, setLocked] = useState({}); // { [chapterId]: true } -> demo only, not saved

  // Local copy for live renaming, re-synced whenever the saved chapters change
  const [chapters, setChapters] = useState(journey.chapters);
  const [syncedChapters, setSyncedChapters] = useState(journey.chapters);
  if (syncedChapters !== journey.chapters) {
    setSyncedChapters(journey.chapters);
    setChapters(journey.chapters);
  }

  // Vertical mouse wheel scrolls the chapter bar sideways
  useEffect(() => {
    const nav = chapterNav.current;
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

  const toggleChapterEditing = () => {
    // "Done" saves renamed chapters
    if (editingChapters && chapters !== journey.chapters) {
      try {
        dispatch(journeySaved(applyJournalChanges(journey, { ...journey, chapters })));
      } catch {
        setChapters(journey.chapters);
      }
    }
    setEditingChapters((e) => !e);
  };

  const controls = {
    editing: editingChapters,
    isOwner,
    locked,
    onRename: (id, title) => setChapters((cs) => cs.map((c) => (c.id === id ? { ...c, title } : c))),
    onToggleLock: (id) => setLocked((l) => ({ ...l, [id]: !l[id] })),
  };

  // Chapter anchors are "#c<chapter no>", e.g. /journal/music-platform#c2 scrolls to chapter 2
  const { hash, state } = useLocation();
  const back = backLinkFor(state, journey);
  const navigate = useNavigate();
  const chapterId = (ch) => `c${Number(ch.number)}`;

  useEffect(() => {
    if (!/^#c\d+$/.test(hash)) return;
    // Wait a frame so the timeline has rendered before scrolling
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  const scrollToChapter = (e, ch) => {
    e.preventDefault();
    const id = chapterId(ch);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    navigate({ hash: `#${id}` }, { replace: true, state }); // keep state so the back link survives
  };

  return (
    <div ref={scrollRef} className="h-screen w-screen overflow-y-scroll">

      {/* Reading progress bar */}
      <ReadingProgress containerRef={scrollRef} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Back Button */}
        <Link to={back.to} className="mt-12 inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] hover:text-[#18181b] transition-colors">
          <ArrowLeft className="size-3" /> {back.label}
        </Link>

        {/* HERO */}
        <motion.section className="mt-6" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">
            <div className="min-w-0">
              <div className="aspect-video overflow-hidden rounded-lg bg-[#efeeea]">
                {journey.cover && <img src={journey.cover} alt="" width={1280} height={720} className="size-full object-cover" />}
              </div>

              {/* Project · Product, Status · active, Public */}
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-[#18181b] text-zinc-100 px-2 py-1">Project · {journey.category}</span>
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-200 border border-zinc-400 px-2 py-1 text-zinc-500">Status · {journey.status}</span>
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-200 border border-zinc-400 px-2 py-1 text-zinc-500 inline-flex items-center gap-1.5">
                  <VisibilityIcon className="size-3" />
                  {visibilityMeta[journey.visibility].label}
                </span>
              </div>

              {/* Title, Author and Description */}
              <h1 className="mt-5 text-4xl sm:text-5xl font-medium tracking-tight text-balance">{journey.title}</h1>
              <p className="mt-3 flex items-center gap-2 text-sm text-[#71717a]">
                <span className="grid size-6 place-items-center rounded-full bg-zinc-100 border border-black/8 font-mono text-[8px] font-semibold">{by.initials}</span>
                by <span className="font-medium text-[#18181b]">{by.fullName}</span>
                {isOwner && <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-orange-600">· You</span>}
              </p>
              <p className="mt-4 text-lg sm:text-xl text-[#71717a] leading-snug max-w-2xl text-pretty">{journey.description}</p>

              {/* Button Row Under Heading */}
              <div className="mt-8 flex flex-wrap items-center gap-3">

                {/* Owner -> Add Entry, others -> Follow / Subscribe / Request */}
                {isOwner ? (
                  <Link to={`/journal/${journey.slug}/new-entry`} className="inline-flex items-center gap-2 rounded-sm bg-[#18181b] py-2 pl-2 pr-3 text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
                    <Plus className="size-4" strokeWidth={2.25} />
                    <span className="text-sm font-medium">Add Entry</span>
                  </Link>
                ) : (
                  <FollowControl slug={journey.slug} relation={relation} following={following} setFollowing={setFollowing}
                    requestFollow={requestFollow} cancelRequest={cancelRequest} approve={approve} />
                )}

                {/* Share Button */}
                <button className="inline-flex items-center gap-2 rounded-sm bg-zinc-100 py-2 pl-2 pr-3 border border-zinc-300 hover:border-zinc-500 transition-colors">
                  <Share2 className="size-4" strokeWidth={2.25} />
                  <span className="text-sm font-medium">Share</span>
                </button>

                {/* Edit Button (owner only) */}
                <JournalEditDialog journey={journey} />

                {/* Delete Button (owner only) */}
                <DeleteJournalDialog journey={journey} />
              </div>
            </div>

            {/* Stat panel */}
            <aside className="space-y-4">
              <div className="rounded-lg bg-zinc-100 border border-black/8 p-5 h-[405px] flex flex-col">
                <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-5">Stats Monitor</div>

                {/* Days, Entries, Milestones */}
                <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 lg:divide-y lg:divide-black/8 border-b border-black/8">
                  <Stat label="Days" value={journey.durationDays.toString()} />
                  <Stat label="Entries" value={journey.entryCount.toString()} />
                  <Stat label="Milestones" value={journey.milestoneCount.toString()} />
                </div>
                <div className="mt-5 flex flex-1 items-center justify-between">
                  {access === "full" ? (
                    <ProgressRing value={journey.progress} size={84} stroke={5} />
                  ) : (
                    <div className="grid size-[84px] place-items-center rounded-full border border-dashed border-zinc-400 text-center">
                      <div>
                        <Lock className="mx-auto size-4 text-[#71717a]" />
                        <div className="mt-1 font-mono text-[8px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Locked</div>
                      </div>
                    </div>
                  )}

                  {/* Follower Count */}
                  <div className="text-right">
                    <div className="font-mono text-2xl font-semibold tabular-nums">{(journey.followers + approvedCount).toLocaleString()}</div>
                    <FollowersButton journey={journey} isOwner={isOwner} />
                  </div>
                </div>
              </div>

              {/* AI Summary */}
              <div className="rounded-lg bg-[#d9e8f7] border border-[#007aff]/20 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="size-3.5 text-[#007aff]" />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]">AI Summary</span>
                </div>
                <p className="text-sm text-[#18181b]/80 leading-relaxed text-pretty">{journey.aiSummary}</p>
              </div>
            </aside>
          </div>
        </motion.section>

        {/* CHAPTER NAV (sticky) */}
        <nav aria-label="Chapters" className="sticky top-0 z-30 mt-16 -mx-5 sm:-mx-8 px-5 sm:px-8 py-3 bg-zinc-200/85 backdrop-blur-md border-y border-black/8">
          <div ref={chapterNav} className="flex items-center gap-1 overflow-x-auto overscroll-x-contain scrollbar-none">
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mr-3 shrink-0">Chapters</span>
            {chapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${chapterId(ch)}`}
                onClick={(e) => scrollToChapter(e, ch)}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase shrink-0 rounded-sm px-2.5 py-1.5 text-[#71717a] hover:text-orange-600 transition-colors"
              >
                {ch.number} · {ch.title}
                {locked[ch.id] && <Lock className="size-3" />}
              </a>
            ))}
            {isOwner && (
              <button type="button" onClick={toggleChapterEditing} aria-pressed={editingChapters}
                className={`ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${editingChapters
                  ? "bg-[#18181b] text-[#f4f3f0] border border-[#18181b]"
                  : "bg-zinc-100 text-[#71717a] border border-zinc-300 hover:border-zinc-500 hover:text-[#18181b]"
                  }`}>
                {editingChapters ? <Check className="size-3" /> : <Pencil className="size-3" />}
                {editingChapters ? "Done" : "Edit chapters"}
              </button>
            )}
          </div>
        </nav>

        {/* TIMELINE */}
        <section className="mt-12 mb-20">
          {access !== "full" && <AccessBanner slug={journey.slug} relation={relation} owner={by.fullName} requestFollow={requestFollow} />}
          <Timeline journey={journey} chapters={chapters} controls={controls} access={access} />
        </section>

        {/* JOURNEY DISCUSSION */}
        {journey.commentsAllowed !== false && access === "full" && (
          <section className="mb-24">
            <CommentsSection
              scope={`journal:${journey.slug}`}
              base={journalComments[journey.slug] ?? []}
              heading={`Discussion · ${journey.title}`}
              emptyHint="No discussion yet. Say something about this journey."
            />
          </section>
        )}

        {/* SHARE CARD - Bottom of the page*/}
        <section className="mb-24">
          <div className="rounded-[10px] bg-[#18181b] text-[#f4f3f0] p-8 sm:p-12 overflow-hidden relative">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 items-end">
              <div>

                {/* Title and Stats */}
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight">{journey.title}</h3>
                <p className="mt-2 text-[#f4f3f0]/70 text-sm max-w-md">
                  By {by.fullName} · {journey.durationDays} days{access === "full" ? ` · ${journey.progress}% complete` : ""}
                </p>

                {/* Days, Entries, Milestones, Followers */}
                <div className="mt-6 flex flex-wrap items-center gap-6">
                  <Stat dark label="Days" value={journey.durationDays.toString()} />
                  <Stat dark label="Entries" value={journey.entryCount.toString()} />
                  <Stat dark label="Milestones" value={journey.milestoneCount.toString()} />
                  <Stat dark label="Followers" value={journey.followers.toLocaleString()} />
                </div>
              </div>

              {/* Buttons bottom right corner */}
              <div className="flex flex-col gap-2">
                <button className="inline-flex items-center gap-2 rounded-sm bg-[#ff5c35] py-2 pl-2 pr-3 text-white hover:opacity-95 transition-opacity">
                  <Share2 className="size-4" strokeWidth={2.25} />
                  <span className="text-sm font-medium">Share to feed</span>
                </button>
                <button className="inline-flex items-center gap-2 rounded-sm bg-[#f4f3f0]/10 ring-1 ring-[#f4f3f0]/20 py-2 pl-2 pr-3 text-[#f4f3f0] hover:bg-[#f4f3f0]/15 transition-colors">
                  <span className="text-sm font-medium">Create social post</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

const Stat = ({ label, value, dark }) => {
  return (
    <div className="pb-2">
      <div className={`font-mono text-2xl font-semibold tabular-nums tracking-tighter ${dark ? "text-[#f4f3f0]" : ""}`}>{value}</div>
      <div className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase ${dark ? "text-[#f4f3f0]/60" : "text-[#71717a]"}`}>{label}</div>
    </div>
  );
}

export default JournalOverview
