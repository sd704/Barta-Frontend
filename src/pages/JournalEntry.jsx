import { useMemo, useRef, useState } from "react";
import { useParams, useLocation } from 'react-router-dom'
import { useSelector } from "react-redux";
import { journeyBySlug, author } from "../mockData/journals";
import { backLinkFor } from "../utils/journalMeta";
import useEditedJournal from "../hooks/useEditedJournal";
import useJournalAccess from "../hooks/useJournalAccess";
import useComments from "../hooks/useComments";
import useToast from "../hooks/useToast";
import { copyLink } from "../utils/shareLink";
import PageShell from "../components/common/PageShell";
import ReadingProgress from "../components/common/ReadingProgress";
import MarkdownBody from "../components/common/MarkdownBody";
import ReadingSurface from "../components/common/ReadingSurface";
import JournalNotFound from "../components/common/JournalNotFound";
import LockedEntry from "../components/journalEntry/LockedEntry";
import EntryArticle from "../components/journalEntry/EntryArticle";
import EntryBreadcrumb from "../components/journalEntry/EntryBreadcrumb";
import EntryHeader from "../components/common/EntryHeader";
import EntryEditDialog from "../components/journalEntry/EntryEditDialog";
import DeleteEntryDialog from "../components/journalEntry/DeleteEntryDialog";
import EntryCover from "../components/common/EntryCover";
import EntryPrevNext from "../components/journalEntry/EntryPrevNext";
import EntryComments from "../components/journalEntry/EntryComments";
import EntryMarginalia from "../components/common/EntryMarginalia";
import FloatingDock from "../components/journalEntry/FloatingDock";

const JournalEntry = () => {
    const { jid, eid } = useParams()
    const base = journeyBySlug(jid);
    const deleted = useSelector(s => Boolean(s.journal.deleted[jid]));
    const edited = useSelector(s => s.journal.journeys[jid]);
    // Check the edited copy, so an entry deleted this session is gone
    if (!base || deleted || !(edited ?? base).entries.some(e => e.id === eid)) return <JournalNotFound what="Entry" />;
    return <EntryGate key={`${jid}:${eid}`} base={base} entryId={eid} />;
}

// Locked page for paid / approval-only journeys
const EntryGate = ({ base, entryId }) => {
    const journey = useEditedJournal(base);
    const entry = journey.entries.find(e => e.id === entryId);
    const { access } = useJournalAccess(journey);

    if (access === "full") return <EntryContent journey={journey} entry={entry} />;

    return (
        <PageShell width="unit-1" className="pt-8 text-center">
            <LockedEntry journey={journey} entry={entry} paid={access === "titles"} />
        </PageShell>
    );
}

const EntryContent = ({ journey, entry }) => {
    const scrollRef = useRef(null);
    const commentsRef = useRef(null);
    const { ToastComponent, triggerToast } = useToast();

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

    // Edit + delete render for the owner only
    const ownerActions = (
        <>
            <EntryEditDialog journey={journey} entry={entry} />
            <DeleteEntryDialog journey={journey} entry={entry} />
        </>
    );

    return (
        <PageShell ref={scrollRef} className="grid grid-cols-1 gap-8 large:cols-3-1"
            top={<ReadingProgress containerRef={scrollRef} />}
            footer={<>
                <FloatingDock entry={entry} commentCount={commentCount} liked={liked} setLiked={setLiked} saved={saved} setSaved={setSaved}
                    onComments={() => commentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    onShare={() => copyLink(triggerToast, `/journal/${journey.slug}/entry/${entry.id}`, "Entry link has been copied!")} />
                {ToastComponent}
            </>}>

            <EntryArticle>
                <EntryBreadcrumb back={back} journey={journey} state={state} />
                <EntryHeader entry={entry} by={by} actions={ownerActions} />
                <EntryCover src={entry.cover} />
                <ReadingSurface className="p-4 medium:p-6 large:p-6" innerClassName="mx-0"><MarkdownBody>{entry.body}</MarkdownBody></ReadingSurface>
                <EntryMarginalia compact entry={entry} journey={journey} linkState={state} className="mt-12" />
                <EntryPrevNext prev={prev} next={next} slug={journey.slug} />
                <EntryComments ref={commentsRef} allowed={commentsAllowed} scope={commentScope} base={entry.comments} />
            </EntryArticle>

            <EntryMarginalia entry={entry} journey={journey} linkState={state} />
        </PageShell>
    );
}

export default JournalEntry
