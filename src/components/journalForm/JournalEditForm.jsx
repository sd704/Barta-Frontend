import { useState } from "react";
import { useDispatch } from "react-redux";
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
import DialogFormActions from "./DialogFormActions";
import { CATEGORIES, CUSTOM_CATEGORY, STATUSES } from "../../utils/journalMeta";
import { applyJournalChanges } from "../../utils/journalEdits";
import { journeySaved } from "../../redux/journalSlice";

const JournalEditForm = ({ journey, close }) => {
    const dispatch = useDispatch();

    const [title, setTitle] = useState(journey.title);
    const [description, setDescription] = useState(journey.description);
    const [category, setCategory] = useState(CATEGORIES.includes(journey.category) ? journey.category : CUSTOM_CATEGORY);
    const [custom, setCustom] = useState(journey.category);
    const [status, setStatus] = useState(journey.status);
    const [visibility, setVisibility] = useState(journey.visibility);
    const [cover, setCover] = useState(journey.cover || null);
    const [tags, setTags] = useState((journey.tags ?? []).join(", "));
    const [comments, setComments] = useState(journey.commentsAllowed ?? true);
    const [progress, setProgress] = useState(journey.progress);
    const [chapters, setChapters] = useState(journey.chapters.map((c) => ({ ...c })));
    const [error, setError] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();
        try {
            const next = applyJournalChanges(journey, {
                title, description, status, visibility, progress, chapters,
                category: category === CUSTOM_CATEGORY ? custom.trim() : category,
                cover: cover ?? "",
                tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
                commentsAllowed: comments,
            });
            dispatch(journeySaved(next));
            close();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unable to save.");
        }
    };

    return (
        <form onSubmit={onSubmit}>
            <div className="flex flex-col gap-6">
                <CoverField value={cover} onChange={setCover} />
                <TextField label="Title" required value={title} onChange={setTitle} />
                <TextAreaField label="Description" value={description} onChange={setDescription} />
                <FieldRow>
                    <CategoryField category={category} onCategory={setCategory} custom={custom} onCustom={setCustom} />
                    <SelectField label="Status" value={status} onChange={setStatus} options={STATUSES} capitalize />
                </FieldRow>
                <div className="flex flex-wrap gap-6">
                    <VisibilityField value={visibility} onChange={setVisibility} />
                    <CommentsField value={comments} onChange={setComments} />
                </div>
                <TextField label="Tags (comma separated)" value={tags} onChange={setTags} />
                <ChapterListEditor chapters={chapters} onChange={setChapters} />
                <ProgressField value={progress} onChange={setProgress} />
                <FormError message={error} />
            </div>
            <DialogFormActions onCancel={close} />
        </form>
    );
}

export default JournalEditForm;
