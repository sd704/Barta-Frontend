import { useState } from "react";
import FieldRow from "./FieldRow";
import CoverField from "./CoverField";
import TextField from "./TextField";
import TextAreaField from "./TextAreaField";
import CategoryField from "./CategoryField";
import SelectField from "./SelectField";
import CommentsField from "./CommentsField";
import VisibilityField from "./VisibilityField";
import ChapterListEditor from "./ChapterListEditor";
import ProgressField from "./ProgressField";
import FormError from "./FormError";
import BusyOverlay from "../common/BusyOverlay";
import DialogFormActions from "./DialogFormActions";
import { CATEGORIES, CUSTOM_CATEGORY, STATUSES } from "../../utils/journalMeta";
import { journalPatch } from "../../utils/journalEdits";
import { apiErrorMessage } from "../../utils/apiError";
import { useDeleteChapterMutation, useUpdateJournalMutation } from "../../redux/api/journalApi";

const JournalEditForm = ({ journey, close }) => {
    const [updateJournal] = useUpdateJournalMutation();
    const [deleteChapter] = useDeleteChapterMutation();

    const [title, setTitle] = useState(journey.title);
    const [description, setDescription] = useState(journey.description);
    const [category, setCategory] = useState(CATEGORIES.includes(journey.category) ? journey.category : CUSTOM_CATEGORY);
    const [custom, setCustom] = useState(journey.category);
    const [status, setStatus] = useState(journey.status);
    const [visibility, setVisibility] = useState(journey.visibility);
    const [cover, setCover] = useState(journey.cover || null);
    const [tags, setTags] = useState((journey.tags ?? []).join(", ")); // not saved, the API has no journal tags (the field goes in item 8)
    const [comments, setComments] = useState(journey.commentsAllowed ?? true);
    const [progress, setProgress] = useState(journey.progress);
    const [chapters, setChapters] = useState(journey.chapters.map((c) => ({ ...c })));
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const onSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const { body, removed } = journalPatch(journey, {
                title, description, status, visibility, progress, chapters, cover,
                category: category === CUSTOM_CATEGORY ? custom : category,
                commentsAllowed: comments,
            });
            setBusy(true);
            // Removed chapters go first: the PATCH must list every chapter that still exists
            for (const chapter of removed) await deleteChapter({ jid: journey.id, cid: chapter.id }).unwrap();
            if (Object.keys(body).length) await updateJournal({ jid: journey.id, ...body }).unwrap();
            close();
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to save."));
        } finally {
            setBusy(false);
        }
    };

    return (
        <form onSubmit={onSubmit}>
            <BusyOverlay open={busy} />
            <div className="flex flex-col gap-6">
                <CoverField value={cover} onChange={setCover} />
                <TextField label="Title" required value={title} onChange={setTitle} />
                <TextAreaField label="Description" required maxLength={500} value={description} onChange={setDescription} />
                <FieldRow>
                    <CategoryField category={category} onCategory={setCategory} custom={custom} onCustom={setCustom} />
                    <SelectField label="Status" value={status} onChange={setStatus} options={STATUSES} capitalize />
                </FieldRow>
                <div className="flex flex-wrap gap-6">
                    <VisibilityField value={visibility} onChange={setVisibility} />
                    <CommentsField value={comments && visibility !== "private"} onChange={setComments} />
                </div>
                <TextField label="Tags (comma separated)" value={tags} onChange={setTags} />
                <ChapterListEditor chapters={chapters} onChange={setChapters} original={journey.chapters} />
                <ProgressField value={progress} onChange={setProgress} />
                <FormError message={error} />
            </div>
            <DialogFormActions onCancel={close} busy={busy} />
        </form>
    );
}

export default JournalEditForm;
