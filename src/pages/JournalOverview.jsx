import { useEffect, useRef, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { journeyBySlug, author } from "../mockData/journals";
import { backLinkFor } from "../utils/journalMeta";
import { applyJournalChanges } from "../utils/journalEdits";
import { journeySaved } from "../redux/journalSlice";
import useEditedJournal from "../hooks/useEditedJournal";
import useJournalAccess from "../hooks/useJournalAccess";
import useToast from "../hooks/useToast";
import { copyLink } from "../utils/shareLink";
import PageShell from "../components/common/PageShell";
import ReadingProgress from "../components/common/ReadingProgress";
import BackLink from "../components/common/BackLink";
import JournalNotFound from "../components/common/JournalNotFound";
import JournalEditDialog from "../components/journalForm/JournalEditDialog";
import JournalHero from "../components/journalOverview/JournalHero";
import JournalIntro from "../components/journalOverview/JournalIntro";
import AddEntryButton from "../components/journalOverview/AddEntryButton";
import FollowControl from "../components/journalOverview/FollowControl";
import ShareButton from "../components/journalOverview/ShareButton";
import DeleteJournalDialog from "../components/journalOverview/DeleteJournalDialog";
import StatsMonitor from "../components/journalOverview/StatsMonitor";
import AiSummary from "../components/journalOverview/AiSummary";
import ChapterNav from "../components/journalOverview/ChapterNav";
import TimelineSection from "../components/journalOverview/TimelineSection";
import JournalDiscussion from "../components/journalOverview/JournalDiscussion";
import ShareCard from "../components/journalOverview/ShareCard";

const JournalOverview = () => {
  const { jid } = useParams()
  const base = journeyBySlug(jid);
  const deleted = useSelector(s => Boolean(s.journal.deleted[jid]));
  if (!base || deleted) return <JournalNotFound />;
  // key resets local state (chapter edits, follow) when moving between journeys
  return <JourneyView key={base.slug} base={base} />;
}

// Chapter anchors are "#c<chapter no>", e.g. /journal/music-platform#c2 scrolls to chapter 2
const chapterAnchor = (ch) => `c${Number(ch.number)}`;

const JourneyView = ({ base }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { hash, state } = useLocation();
  const journey = useEditedJournal(base);
  const { relation, access, requestFollow, cancelRequest, approve } = useJournalAccess(journey);
  const scrollRef = useRef(null);
  const { ToastComponent, triggerToast } = useToast();

  const isOwner = !journey.owner;
  const approvedCount = useSelector(s => s.journal.approvedFollowers[journey.slug]?.length ?? 0); // pending followers approved this session
  const by = journey.owner ?? author;
  const back = backLinkFor(state, journey);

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

  useEffect(() => {
    if (!/^#c\d+$/.test(hash)) return;
    // Wait a frame so the timeline has rendered before scrolling
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  const scrollToChapter = (e, ch) => {
    e.preventDefault();
    const id = chapterAnchor(ch);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    navigate({ hash: `#${id}` }, { replace: true, state }); // keep state so the back link survives
  };

  // Owner -> Add Entry, others -> Follow / Subscribe / Request; Edit and Delete render for the owner only
  const actions = (
    <>
      {isOwner ? <AddEntryButton slug={journey.slug} /> : (
        <FollowControl slug={journey.slug} relation={relation} following={following} setFollowing={setFollowing}
          requestFollow={requestFollow} cancelRequest={cancelRequest} approve={approve} />
      )}
      <ShareButton onShare={() => copyLink(triggerToast, `/journal/${journey.slug}`, "Journal link has been copied!")} />
      <JournalEditDialog journey={journey} />
      <DeleteJournalDialog journey={journey} />
    </>
  );

  return (
    <PageShell ref={scrollRef} top={<ReadingProgress containerRef={scrollRef} />} footer={ToastComponent}>
      <BackLink to={back.to} label={back.label} />

      <JournalHero
        intro={<JournalIntro journey={journey} by={by} isOwner={isOwner} actions={actions} />}
        stats={<StatsMonitor journey={journey} access={access} followerCount={journey.followers + approvedCount} isOwner={isOwner} />}
        sidebar={<AiSummary text={journey.aiSummary} />}
      >
        <ChapterNav chapters={chapters} locked={locked} anchorFor={chapterAnchor} onChapterClick={scrollToChapter}
          isOwner={isOwner} editing={editingChapters} onToggleEditing={toggleChapterEditing} />

        <TimelineSection journey={journey} chapters={chapters} controls={controls} access={access}
          relation={relation} ownerName={by.fullName} requestFollow={requestFollow}
          onShareEntry={(entry) => copyLink(triggerToast, `/journal/${journey.slug}/entry/${entry.id}`, "Entry link has been copied!")} />

        {journey.commentsAllowed !== false && access === "full" && <JournalDiscussion journey={journey} />}
      </JournalHero>

      <ShareCard journey={journey} authorName={by.fullName} showProgress={access === "full"} />
    </PageShell>
  );
}

export default JournalOverview
