import { useState } from "react";
import { useDispatch } from "react-redux";
import { Pencil } from "lucide-react";
import Modal from "./Modal";
import Field from "./form/Field";
import CoverField from "./form/CoverField";
import CommentsField from "./form/CommentsField";
import TagsField from "./form/TagsField";
import ProgressField from "./form/ProgressField";
import MarkdownEditor from "./form/MarkdownEditor";
import { FormActions } from "./JournalEditDialog";
import { fieldCls, MOODS, ENTRY_TYPES, VISIBILITY_OPTIONS } from "./journeyMeta";
import { applyJournalChanges, applyEntryChanges } from "../../utils/journalEdits";
import { journeySaved } from "../../redux/journalSlice";

// Owner only: renders nothing on other people's journeys
const EntryEditDialog = ({ journey, entry }) => {
    const [open, setOpen] = useState(false);
    if (journey.owner) return null;

    return (
        <>
            <button type="button" onClick={() => setOpen(true)}
                aria-label="Edit entry" title="Edit entry"
                className="grid size-9 place-items-center rounded-full bg-zinc-100 border border-zinc-300 hover:border-zinc-500 transition-colors cursor-pointer">
                <Pencil className="size-4" strokeWidth={2.25} />
            </button>

            <Modal open={open} onClose={() => setOpen(false)} title="Edit entry" description="Changes last for this demo session only." className="max-w-3xl">
                <EntryEditForm journey={journey} entry={entry} close={() => setOpen(false)} />
            </Modal>
        </>
    );
}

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
        <form className="space-y-5" onSubmit={onSubmit}>
            <Field label="Title">
                <input required value={draft.title} onChange={(e) => set({ title: e.target.value })} className={fieldCls} />
            </Field>
            <Field label="Chapter">
                <select value={draft.chapterId} onChange={(e) => set({ chapterId: e.target.value })} className={fieldCls}>
                    {journey.chapters.map((c) => <option key={c.id} value={c.id}>Chapter {c.number} · {c.title}</option>)}
                    <option value="new">+ New chapter</option>
                </select>
            </Field>
            {draft.chapterId === "new" && (
                <Field label="New chapter title">
                    <input required value={newChapter} onChange={(e) => setNewChapter(e.target.value)} className={fieldCls} />
                </Field>
            )}
            <Field label="Preview">
                <textarea rows={2} maxLength={240} value={draft.preview} onChange={(e) => set({ preview: e.target.value })} className={`${fieldCls} resize-none`} />
            </Field>

            <CoverField value={draft.cover ?? null} onChange={(cover) => set({ cover: cover ?? undefined })} />

            <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Mood">
                    <select value={draft.mood} onChange={(e) => set({ mood: e.target.value })} className={fieldCls}>
                        {Array.from(new Set([...MOODS, draft.mood])).map((m) => <option key={m}>{m}</option>)}
                    </select>
                </Field>
                <Field label="Entry type">
                    <select value={draft.type} onChange={(e) => set({ type: e.target.value })} className={`${fieldCls} capitalize`}>
                        {ENTRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                </Field>
                <Field label="Visibility">
                    <select value={draft.visibility} onChange={(e) => set({ visibility: e.target.value })} className={fieldCls}>
                        {VISIBILITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                </Field>
                <CommentsField value={draft.commentsAllowed} onChange={(commentsAllowed) => set({ commentsAllowed })} />
            </div>

            <TagsField tags={draft.tags} onChange={(tags) => set({ tags })} />

            <div>
                <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Body</span>
                <MarkdownEditor value={draft.body} onChange={(body) => set({ body })} />
            </div>

            <ProgressField value={progress} onChange={setProgress} />

            {error && <p role="alert" className="text-sm text-[#ef4444]">{error}</p>}

            <FormActions onCancel={close} />
        </form>
    );
}

export default EntryEditDialog;
