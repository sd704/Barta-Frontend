import { useState } from "react";
import FieldRow from "../journalForm/FieldRow";
import TextField from "../journalForm/TextField";
import TextAreaField from "../journalForm/TextAreaField";
import SelectField from "../journalForm/SelectField";
import CoverField from "../journalForm/CoverField";
import TagsField from "../journalForm/TagsField";
import BodyField from "../journalForm/BodyField";
import ProgressField from "../journalForm/ProgressField";
import FormError from "../journalForm/FormError";
import BusyOverlay from "../common/BusyOverlay";
import DialogFormActions from "../journalForm/DialogFormActions";
import SharingFields from "../newEntry/SharingFields";
import { MOODS, ENTRY_TYPES } from "../../utils/journalMeta";
import { entryPatch } from "../../utils/journalEdits";
import { apiErrorMessage } from "../../utils/apiError";
import { useUpdateEntryMutation, useUpdateJournalMutation } from "../../redux/api/journalApi";

const EntryEditForm = ({ journey, entry, close }) => {
    const [updateEntry] = useUpdateEntryMutation();
    const [updateJournal] = useUpdateJournalMutation();

    const [draft, setDraft] = useState({
        title: entry.title, preview: entry.preview, body: entry.body, type: entry.type, mood: entry.mood,
        tags: [...entry.tags], visibility: entry.visibility, cover: entry.cover, chapterId: entry.chapterId,
        commentsAllowed: entry.commentsAllowed ?? true,
    });
    const [progress, setProgress] = useState(journey.progress);
    const [newChapter, setNewChapter] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
    const chapterOptions = [...journey.chapters.map((c) => ({ value: c.id, label: `Chapter ${c.number} · ${c.title}` })), { value: "new", label: "+ New chapter" }];
    const moodOptions = Array.from(new Set([...MOODS, draft.mood].filter(Boolean)));

    const onSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const moving = draft.chapterId === "new";
            const body = entryPatch(entry, { ...draft, chapterId: moving ? entry.chapterId : draft.chapterId });
            // The API creates the chapter and moves the entry into it in the same request
            if (moving) body.newChapter = newChapter.trim();
            setBusy(true);
            if (Object.keys(body).length) await updateEntry({ eid: entry.id, jid: journey.id, ...body }).unwrap();
            // Progress belongs to the journal, the entry PATCH ignores it
            if (progress !== journey.progress) await updateJournal({ jid: journey.id, progress }).unwrap();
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
                <TextField label="Title" required value={draft.title} onChange={(title) => set({ title })} />
                <SelectField label="Chapter" value={draft.chapterId} onChange={(chapterId) => set({ chapterId })} options={chapterOptions} />
                {draft.chapterId === "new" && <TextField label="New chapter title" required value={newChapter} onChange={setNewChapter} />}
                <TextAreaField label="Preview" rows={2} maxLength={280} required value={draft.preview} onChange={(preview) => set({ preview })} />
                <CoverField value={draft.cover ?? null} onChange={(cover) => set({ cover })} />
                <FieldRow>
                    <SelectField label="Mood" value={draft.mood} onChange={(mood) => set({ mood })} options={moodOptions} />
                    <SelectField label="Entry type" value={draft.type} onChange={(type) => set({ type })} options={ENTRY_TYPES} capitalize />
                </FieldRow>
                <SharingFields journalVisibility={journey.visibility} visibility={draft.visibility} onVisibility={(visibility) => set({ visibility })}
                    comments={draft.commentsAllowed} onComments={(commentsAllowed) => set({ commentsAllowed })} />
                <TagsField tags={draft.tags} onChange={(tags) => set({ tags })} />
                <BodyField value={draft.body} onChange={(body) => set({ body })} />
                <ProgressField value={progress} onChange={setProgress} />
                <FormError message={error} />
            </div>
            <DialogFormActions onCancel={close} busy={busy} />
        </form>
    );
}

export default EntryEditForm;
