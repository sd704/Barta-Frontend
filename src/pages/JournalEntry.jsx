import { useMemo, useRef, useState } from "react";
import { useParams, useLocation } from 'react-router-dom'
import { backLinkFor } from "../utils/journalMeta";
import useJourney from "../hooks/useJourney";
import useJournalAccess from "../hooks/useJournalAccess";
import useToast from "../hooks/useToast";
import useImagePreview from "../hooks/useImagePreview";
import { useGetLoggedInUserQuery } from "../redux/api/userApi";
import { useGetEntryQuery } from "../redux/api/journalApi";
import { copyLink } from "../utils/shareLink";
import PageShell from "../components/common/PageShell";
import PageLoader from "../components/common/PageLoader";
import ReadingProgress from "../components/common/ReadingProgress";
import ImagePreview from "../components/common/ImagePreview";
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
    const { journey, isLoading, error } = useJourney(jid);
    if (isLoading) return <PageLoader />;
    if (error) return <JournalNotFound error={error} />;
    return <EntryGate key={`${jid}:${eid}`} journey={journey} entryId={eid} />;
}

// Locked page for paid / approval-only journeys
const EntryGate = ({ journey, entryId }) => {
    const { access } = useJournalAccess(journey);

    if (access === "full") return <EntryLoader journey={journey} entryId={entryId} />;

    return (
        <PageShell width="unit-1" className="pt-8 text-center">
            <LockedEntry journey={journey} entry={journey.entries.find(e => e.id === entryId)} paid={access === "titles"} />
        </PageShell>
    );
}

// The body comes from the entry route, the journal only lists the entries for the timeline
const EntryLoader = ({ journey, entryId }) => {
    const { data: entry, isLoading, error } = useGetEntryQuery(entryId);
    if (isLoading) return <PageLoader />;
    if (error) return <JournalNotFound what="Entry" error={error} />;
    if (String(entry.journalId) !== String(journey.id)) return <JournalNotFound what="Entry" />;
    return <EntryContent journey={journey} entry={entry} />;
}

const EntryContent = ({ journey, entry }) => {
    const scrollRef = useRef(null);
    const commentsRef = useRef(null);
    const { ToastComponent, triggerToast } = useToast();
    const { data: me } = useGetLoggedInUserQuery();
    const { openImage } = useImagePreview();

    const by = journey.by;
    const { state } = useLocation();
    const back = backLinkFor(state, journey);
    const isOwner = !journey.owner;
    const isAuthor = String(entry.authorId) === String(me?._id);
    const showError = (text) => triggerToast({ showPfp: false, text }, 2500);

    // Local only for other readers until the like and bookmark calls are wired (API item 2)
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
            <DeleteEntryDialog journey={journey} entry={entry} onError={showError} />
        </>
    );

    return (
        <PageShell ref={scrollRef} className="grid grid-cols-1 gap-8 large:cols-3-1"
            top={<ReadingProgress containerRef={scrollRef} />}
            footer={<>
                <FloatingDock entry={entry} commentCount={entry.commentCount} isAuthor={isAuthor}
                    liked={liked} setLiked={setLiked} saved={saved} setSaved={setSaved}
                    onComments={() => commentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    onShare={() => copyLink(triggerToast, `/journal/${journey.id}/entry/${entry.id}`, "Entry link has been copied!")} />
                {ToastComponent}
                <ImagePreview />
            </>}>

            <EntryArticle>
                <EntryBreadcrumb back={back} journey={journey} state={state} />
                <EntryHeader entry={entry} by={by} actions={ownerActions} />
                <EntryCover src={entry.cover} />
                <ReadingSurface className="p-4 medium:p-6 large:p-6" innerClassName="mx-0"><MarkdownBody onImageOpen={openImage}>{entry.body}</MarkdownBody></ReadingSurface>
                <EntryMarginalia compact entry={entry} journey={journey} linkState={state} className="mt-12" />
                <EntryPrevNext prev={prev} next={next} journalId={journey.id} />
                <EntryComments ref={commentsRef} scope={{ jid: journey.id, eid: entry.id }} canModerate={isOwner} onError={showError} />
            </EntryArticle>

            <EntryMarginalia entry={entry} journey={journey} linkState={state} />
        </PageShell>
    );
}

export default JournalEntry
