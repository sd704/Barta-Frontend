import { useState } from "react";
import { useDispatch } from "react-redux";
import FieldRow from "../journalForm/FieldRow";
import TextField from "../journalForm/TextField";
import TextAreaField from "../journalForm/TextAreaField";
import SelectField from "../journalForm/SelectField";
import CoverField from "../journalForm/CoverField";
import TagsField from "../journalForm/TagsField";
import BodyField from "../journalForm/BodyField";
import ProgressField from "../journalForm/ProgressField";
import FormError from "../journalForm/FormError";
import DialogFormActions from "../journalForm/DialogFormActions";
import SharingFields from "../newEntry/SharingFields";
import { MOODS, ENTRY_TYPES } from "../../utils/journalMeta";
import { applyJournalChanges, applyEntryChanges } from "../../utils/journalEdits";
import { journeySaved } from "../../redux/journalSlice";

const EntryEditForm = ({ journey, entry, close }) => {
    const dispatch = useDispatch();

    const [draft, setDraft] = useState({
        title: entry.title, preview: entry.preview, body: entry.body, type: entry.type, mood: entry.mood,
        tags: [...entry.tags], visibility: entry.visibility, cover: entry.cover, chapterId: entry.chapterId,
        commentsAllowed: entry.commentsAllowed ?? true,
    });
    const [progress, setProgress] = useState(journey.progress);
    const [newChapter, setNewChapter] = useState("");
    const [error, setError] = useState("");

    const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
    const chapterOptions = [...journey.chapters.map((c) => ({ value: c.id, label: `Chapter ${c.number} · ${c.title}` })), { value: "new", label: "+ New chapter" }];

    const onSubmit = (e) => {
        e.preventDefault();
        try {
            let next;
            if (draft.chapterId === "new") {
                // Create the chapter first, then move the entry into it, saved as one change
                const id = `chapter-${Date.now()}`;
                const chapters = [...journey.chapters, { id, number: String(journey.chapters.length + 1).padStart(2, "0"), title: newChapter.trim(), entries: [] }];
                const withChapter = applyJournalChanges(journey, { ...journey, commentsAllowed: journey.commentsAllowed ?? true, chapters });
                next = applyEntryChanges(withChapter, entry.id, { ...draft, chapterId: id }, progress);
            } else {
                next = applyEntryChanges(journey, entry.id, draft, progress);
            }
            dispatch(journeySaved(next));
            close();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unable to save.");
        }
    };

    return (
        <form onSubmit={onSubmit}>
            <div className="flex flex-col gap-6">
                <TextField label="Title" required value={draft.title} onChange={(title) => set({ title })} />
                <SelectField label="Chapter" value={draft.chapterId} onChange={(chapterId) => set({ chapterId })} options={chapterOptions} />
                {draft.chapterId === "new" && <TextField label="New chapter title" required value={newChapter} onChange={setNewChapter} />}
                <TextAreaField label="Preview" rows={2} maxLength={240} value={draft.preview} onChange={(preview) => set({ preview })} />
                <CoverField value={draft.cover ?? null} onChange={(cover) => set({ cover: cover ?? undefined })} />
                <FieldRow>
                    <SelectField label="Mood" value={draft.mood} onChange={(mood) => set({ mood })} options={Array.from(new Set([...MOODS, draft.mood]))} />
                    <SelectField label="Entry type" value={draft.type} onChange={(type) => set({ type })} options={ENTRY_TYPES} capitalize />
                </FieldRow>
                <SharingFields visibility={draft.visibility} onVisibility={(visibility) => set({ visibility })}
                    comments={draft.commentsAllowed} onComments={(commentsAllowed) => set({ commentsAllowed })} />
                <TagsField tags={draft.tags} onChange={(tags) => set({ tags })} />
                <BodyField value={draft.body} onChange={(body) => set({ body })} />
                <ProgressField value={progress} onChange={setProgress} />
                <FormError message={error} />
            </div>
            <DialogFormActions onCancel={close} />
        </form>
    );
}

export default EntryEditForm;
