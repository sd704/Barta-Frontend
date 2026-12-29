import { useEffect, useRef, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { backLinkFor } from "../utils/journalMeta";
import { apiErrorMessage } from "../utils/apiError";
import useJourney from "../hooks/useJourney";
import useJournalAccess from "../hooks/useJournalAccess";
import useFollowJournal from "../hooks/useFollowJournal";
import useToast from "../hooks/useToast";
import { useUpdateJournalMutation } from "../redux/api/journalApi";
import { copyLink } from "../utils/shareLink";
import PageShell from "../components/common/PageShell";
import PageLoader from "../components/common/PageLoader";
import BusyOverlay from "../components/common/BusyOverlay";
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

const toast = (triggerToast, text) => triggerToast({ showPfp: false, text }, 2500);

const JournalOverview = () => {
  const { jid } = useParams()
  const { journey, isLoading, isFetching, error } = useJourney(jid);
  if (isLoading) return <PageLoader />;
  if (error) return <JournalNotFound error={error} />;
  // key resets local state (chapter edits) when moving between journeys
  return <JourneyView key={journey.id} journey={journey} isFetching={isFetching} />;
}

// Chapter anchors are "#c<chapter no>", e.g. /journal/<jid>#c2 scrolls to chapter 2
const chapterAnchor = (ch) => `c${Number(ch.number)}`;

const JourneyView = ({ journey, isFetching }) => {
  const navigate = useNavigate();
  const { hash, state } = useLocation();
  const { relation, access } = useJournalAccess(journey);
  const [updateJournal, { isLoading: savingChapters }] = useUpdateJournalMutation();
  const scrollRef = useRef(null);
  const { ToastComponent, triggerToast } = useToast();
  const { follow, unfollow, busy } = useFollowJournal(journey.id, (text) => toast(triggerToast, text));
  const followBusy = busy || isFetching; // until the reloaded journal shows the new status

  const isOwner = !journey.owner;
  const by = journey.by;
  const back = backLinkFor(state, journey);

  const [editingChapters, setEditingChapters] = useState(false);
  const [locked, setLocked] = useState({}); // { [chapterId]: true } -> demo only, not saved (API item 9)

  // Local copy for live renaming, re-synced whenever the saved chapters change
  const [chapters, setChapters] = useState(journey.chapters);
  const [syncedChapters, setSyncedChapters] = useState(journey.chapters);
  if (syncedChapters !== journey.chapters) {
    setSyncedChapters(journey.chapters);
    setChapters(journey.chapters);
  }

  const saveChapterNames = async () => {
    const renamed = chapters.map((c) => ({ cid: c.id, title: c.title.trim() }));
    if (renamed.some((c) => !c.title)) {
      setChapters(journey.chapters);
      return toast(triggerToast, "Chapter names cannot be empty.");
    }
    try {
      await updateJournal({ jid: journey.id, chapters: renamed }).unwrap();
    } catch (err) {
      setChapters(journey.chapters);
      toast(triggerToast, apiErrorMessage(err, "Unable to rename chapters."));
    }
  };

  const toggleChapterEditing = () => {
    // "Done" saves renamed chapters
    if (editingChapters && chapters !== journey.chapters) saveChapterNames();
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
      {isOwner ? <AddEntryButton journalId={journey.id} /> : (
        <FollowControl journey={journey} relation={relation} follow={follow} unfollow={unfollow} busy={followBusy} />
      )}
      <ShareButton onShare={() => copyLink(triggerToast, `/journal/${journey.id}`, "Journal link has been copied!")} />
      <JournalEditDialog journey={journey} />
      <DeleteJournalDialog journey={journey} onError={(text) => toast(triggerToast, text)} />
    </>
  );

  // Comments that exist stay readable after the author turns comments off
  const showDiscussion = access === "full" && (journey.commentsAllowed || journey.commentCount > 0);

  return (
    <PageShell ref={scrollRef} top={<ReadingProgress containerRef={scrollRef} />} footer={ToastComponent}>
      <BusyOverlay open={savingChapters} />
      <BackLink to={back.to} label={back.label} />

      <JournalHero
        intro={<JournalIntro journey={journey} by={by} isOwner={isOwner} actions={actions} />}
        stats={<StatsMonitor journey={journey} access={access} followerCount={journey.followers} isOwner={isOwner} />}
        sidebar={journey.aiSummary ? <AiSummary text={journey.aiSummary} /> : null}
      >
        <ChapterNav chapters={chapters} locked={locked} anchorFor={chapterAnchor} onChapterClick={scrollToChapter}
          isOwner={isOwner} editing={editingChapters} onToggleEditing={toggleChapterEditing} />

        <TimelineSection journey={journey} chapters={chapters} controls={controls} access={access}
          relation={relation} ownerName={by.fullName} requestFollow={follow} busy={followBusy}
          onShareEntry={(entry) => copyLink(triggerToast, `/journal/${journey.id}/entry/${entry.id}`, "Entry link has been copied!")} />

        {showDiscussion && <JournalDiscussion journey={journey} isOwner={isOwner} onError={(text) => toast(triggerToast, text)} />}
      </JournalHero>

      <ShareCard journey={journey} authorName={by.fullName} showProgress={access === "full"} />
    </PageShell>
  );
}

export default JournalOverview
