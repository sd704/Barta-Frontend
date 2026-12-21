import { useState } from "react";
import { useParams } from "react-router-dom";
import { MOODS, ENTRY_TYPES } from "../utils/journalMeta";
import { commentsFor } from "../utils/journalEdits";
import { apiErrorMessage } from "../utils/apiError";
import useJourney from "../hooks/useJourney";
import { useCreateEntryMutation } from "../redux/api/journalApi";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import PageLoader from "../components/common/PageLoader";
import BackLink from "../components/common/BackLink";
import ConfirmationCard from "../components/common/ConfirmationCard";
import BusyOverlay from "../components/common/BusyOverlay";
import JournalNotFound from "../components/common/JournalNotFound";
import FormCard from "../components/journalForm/FormCard";
import FormError from "../components/journalForm/FormError";
import FieldRow from "../components/journalForm/FieldRow";
import TextField from "../components/journalForm/TextField";
import TextAreaField from "../components/journalForm/TextAreaField";
import SelectField from "../components/journalForm/SelectField";
import CoverField from "../components/journalForm/CoverField";
import TagsField from "../components/journalForm/TagsField";
import BodyField from "../components/journalForm/BodyField";
import ProgressField from "../components/journalForm/ProgressField";
import PageFormActions from "../components/journalForm/PageFormActions";
import ChapterPicker from "../components/newEntry/ChapterPicker";
import SharingFields from "../components/newEntry/SharingFields";

const NewEntry = () => {
    const { jid } = useParams();
    const { journey, isLoading, error } = useJourney(jid);
    if (isLoading) return <PageLoader />;
    // Only the author writes entries
    if (error || journey.owner) return <JournalNotFound error={error} />;
    return <NewEntryForm key={journey.id} journey={journey} />;
}

const NewEntryForm = ({ journey }) => {
    const journalLink = `/journal/${journey.id}`;
    const [createEntry, { isLoading: busy }] = useCreateEntryMutation();

    const [mode, setMode] = useState(journey.chapters.length > 0 ? "existing" : "new");
    const [chapter, setChapter] = useState(journey.chapters.at(-1)?.id ?? "");
    const [newChapter, setNewChapter] = useState("");
    const [title, setTitle] = useState("");
    const [type, setType] = useState("journal");
    const [body, setBody] = useState("");
    const [preview, setPreview] = useState("");
    const [cover, setCover] = useState(null);
    const [comments, setComments] = useState(true);
    const [mood, setMood] = useState("Focused");
    const [tags, setTags] = useState([]);
    const [visibility, setVisibility] = useState(journey.visibility);
    const [progress, setProgress] = useState(journey.progress);
    const [error, setError] = useState("");
    const [done, setDone] = useState(false);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !preview.trim() || (mode === "new" && !newChapter.trim())) return;
        setError("");
        try {
            await createEntry({
                jid: journey.id,
                ...(mode === "existing" ? { chapterId: chapter } : { newChapter: newChapter.trim() }),
                type, title: title.trim(), preview: preview.trim(), body, mood, tags, visibility,
                commentsAllowed: commentsFor(visibility, comments),
                ...(cover ? { cover } : {}),
                ...(progress !== journey.progress ? { progress } : {}),
            }).unwrap();
            setDone(true);
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to publish this entry."));
        }
    };

    if (done) {
        return (
            <ConfirmationCard title="Entry logged" linkTo={journalLink} linkLabel="Back to journey">
                <p>“{title.trim()}” is now part of “{journey.title}”.</p>
            </ConfirmationCard>
        );
    }

    return (
        <PageShell width="unit-1">
            <BusyOverlay open={busy} />
            <BackLink to={journalLink} label={journey.title} />
            <PageHeader title="Write an entry" />

            <FormCard onSubmit={onSubmit} actions={<PageFormActions cancelTo={journalLink} label={busy ? "Publishing…" : "Publish entry"} busy={busy} />}>
                <TextField label="Title" required value={title} onChange={setTitle} placeholder="What happened?" />
                <ChapterPicker chapters={journey.chapters} mode={mode} onMode={setMode} chapter={chapter} onChapter={setChapter}
                    newChapter={newChapter} onNewChapter={setNewChapter} />
                <TextAreaField label="Preview (shown on timeline cards)" rows={2} maxLength={280} required value={preview} onChange={setPreview} placeholder="A one or two line teaser…" />
                <CoverField value={cover} onChange={setCover} />
                <FieldRow>
                    <SelectField label="Mood" value={mood} onChange={setMood} options={MOODS} />
                    <SelectField label="Entry type" value={type} onChange={setType} options={ENTRY_TYPES} capitalize />
                </FieldRow>
                <TagsField tags={tags} onChange={setTags} />
                <SharingFields journalVisibility={journey.visibility} visibility={visibility} onVisibility={setVisibility} comments={comments} onComments={setComments} />
                <BodyField value={body} onChange={setBody} />
                <ProgressField value={progress} onChange={setProgress} />
                <FormError message={error} />
            </FormCard>
        </PageShell>
    );
}

export default NewEntry;
