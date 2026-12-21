import { useState } from "react";
import { CATEGORIES, CUSTOM_CATEGORY } from "../utils/journalMeta";
import { commentsFor } from "../utils/journalEdits";
import { apiErrorMessage } from "../utils/apiError";
import { useCreateJournalMutation } from "../redux/api/journalApi";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import BackLink from "../components/common/BackLink";
import ConfirmationCard from "../components/common/ConfirmationCard";
import BusyOverlay from "../components/common/BusyOverlay";
import FormCard from "../components/journalForm/FormCard";
import FormError from "../components/journalForm/FormError";
import CoverField from "../components/journalForm/CoverField";
import TextField from "../components/journalForm/TextField";
import TextAreaField from "../components/journalForm/TextAreaField";
import CategoryField from "../components/journalForm/CategoryField";
import VisibilityField from "../components/journalForm/VisibilityField";
import CommentsField from "../components/journalForm/CommentsField";
import PageFormActions from "../components/journalForm/PageFormActions";
import ChapterSetup from "../components/newJournal/ChapterSetup";

const NewJournal = () => {
    const [createJournal, { isLoading: busy }] = useCreateJournalMutation();
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [custom, setCustom] = useState("");
    const [visibility, setVisibility] = useState("public");
    const [tags, setTags] = useState(""); // not saved, the API has no journal tags (the field goes in item 8)
    const [cover, setCover] = useState(null);
    const [comments, setComments] = useState(true);
    const [useChapters, setUseChapters] = useState(false);
    const [chapters, setChapters] = useState([""]);
    const [error, setError] = useState("");
    const [created, setCreated] = useState(null);

    const onSubmit = async (e) => {
        e.preventDefault();
        const finalCategory = (category === CUSTOM_CATEGORY ? custom : category).trim();
        if (!title.trim() || !desc.trim() || !finalCategory) return;
        setError("");
        try {
            const journal = await createJournal({
                title: title.trim(),
                about: desc.trim(),
                category: finalCategory,
                visibility,
                commentsAllowed: commentsFor(visibility, comments),
                ...(cover ? { cover } : {}),
                ...(useChapters ? { chapters: chapters.map((c) => c.trim()).filter(Boolean) } : {}),
            }).unwrap();
            setCreated(journal);
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to create this journal."));
        }
    };

    if (created) {
        return (
            <ConfirmationCard title={`“${created.title}” is ready`} linkTo={`/journal/${created._id}`} linkLabel="Open journal">
                <p>Write the first entry whenever you're ready.</p>
            </ConfirmationCard>
        );
    }

    return (
        <PageShell width="unit-1">
            <BusyOverlay open={busy} />
            <BackLink to="/journal" label="Journal" />
            <PageHeader title="Begin a journey" />

            <FormCard onSubmit={onSubmit} actions={<PageFormActions cancelTo="/journal" label={busy ? "Creating…" : "Create Journey"} busy={busy} />}>
                <CoverField value={cover} onChange={setCover} />
                <TextField label="Title" required value={title} onChange={setTitle} placeholder="Building a music platform" />
                <TextAreaField label="Description" required maxLength={500} value={desc} onChange={setDesc} placeholder="What are you working toward?" />
                <CategoryField category={category} onCategory={setCategory} custom={custom} onCustom={setCustom} autoFocusCustom />
                <VisibilityField value={visibility} onChange={setVisibility} />
                <TextField label="Tags (comma separated)" value={tags} onChange={setTags} placeholder="audio, design" />
                <CommentsField value={comments && visibility !== "private"} onChange={setComments} />
                <ChapterSetup enabled={useChapters} onEnabled={setUseChapters} chapters={chapters} onChapters={setChapters} />
                <FormError message={error} />
            </FormCard>
        </PageShell>
    );
}

export default NewJournal;
