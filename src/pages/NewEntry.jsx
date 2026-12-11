import { useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { journeyBySlug } from "../mockData/journals";
import { MOODS, ENTRY_TYPES } from "../utils/journalMeta";
import useEditedJournal from "../hooks/useEditedJournal";
import PageShell from "../components/common/PageShell";
import PageTitle from "../components/common/PageTitle";
import BackLink from "../components/common/BackLink";
import ConfirmationCard from "../components/common/ConfirmationCard";
import JournalNotFound from "../components/common/JournalNotFound";
import FormCard from "../components/journalForm/FormCard";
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
    const base = journeyBySlug(jid);
    const deleted = useSelector(s => Boolean(s.journal.deleted[jid]));
    if (!base || deleted) return <JournalNotFound />;
    return <NewEntryForm key={base.slug} base={base} />;
}

// Design demo: the form validates and confirms, nothing is saved yet
const NewEntryForm = ({ base }) => {
    const journey = useEditedJournal(base);
    const journalLink = `/journal/${journey.slug}`;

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
    const [done, setDone] = useState(false);

    const onSubmit = (e) => {
        e.preventDefault();
        if (title.trim() && (mode === "existing" || newChapter.trim())) setDone(true);
    };

    return (
        <PageShell className="max-w-3xl px-5 py-12 sm:py-16">
            <BackLink to={journalLink} label={journey.title} />
            <PageTitle>Write an entry</PageTitle>

            {done ? (
                <ConfirmationCard title="Entry logged" linkTo={journalLink} linkLabel="Back to journey">
                    <p className="mt-2 text-sm text-[#71717a]">Design demo — entries aren't saved yet.</p>
                </ConfirmationCard>
            ) : (
                <FormCard onSubmit={onSubmit}>
                    <TextField label="Title" required value={title} onChange={setTitle} placeholder="What happened?" />
                    <ChapterPicker chapters={journey.chapters} mode={mode} onMode={setMode} chapter={chapter} onChapter={setChapter}
                        newChapter={newChapter} onNewChapter={setNewChapter} />
                    <TextAreaField label="Preview (shown on timeline cards)" rows={2} maxLength={240} value={preview} onChange={setPreview} placeholder="A one or two line teaser…" />
                    <CoverField value={cover} onChange={setCover} />
                    <FieldRow>
                        <SelectField label="Mood" value={mood} onChange={setMood} options={MOODS} />
                        <SelectField label="Entry type" value={type} onChange={setType} options={ENTRY_TYPES} capitalize />
                    </FieldRow>
                    <TagsField tags={tags} onChange={setTags} />
                    <SharingFields visibility={visibility} onVisibility={setVisibility} comments={comments} onComments={setComments} />
                    <BodyField value={body} onChange={setBody} />
                    <ProgressField value={progress} onChange={setProgress} />
                    <PageFormActions cancelTo={journalLink} label="Publish entry" />
                </FormCard>
            )}
        </PageShell>
    );
}

export default NewEntry;
