import { useState } from "react";
import { useDispatch } from "react-redux";
import { Pencil, Save, X, Plus } from "lucide-react";
import Modal from "./Modal";
import Field from "./form/Field";
import CoverField from "./form/CoverField";
import CommentsField from "./form/CommentsField";
import ProgressField from "./form/ProgressField";
import { fieldCls, CATEGORIES, STATUSES, VISIBILITY_OPTIONS } from "./journeyMeta";
import { applyJournalChanges } from "../../utils/journalEdits";
import { journeySaved } from "../../redux/journalSlice";

// Owner only: renders nothing on other people's journeys
const JournalEditDialog = ({ journey }) => {
    const [open, setOpen] = useState(false);
    if (journey.owner) return null;

    return (
        <>
            <button type="button" onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 rounded-sm bg-zinc-100 py-2 pl-2 pr-3 border border-zinc-300 hover:border-zinc-500 transition-colors">
                <Pencil className="size-4" strokeWidth={2.25} />
                <span className="text-sm font-medium">Edit</span>
            </button>

            <Modal open={open} onClose={() => setOpen(false)} title="Edit journal" description="Changes last for this demo session only." className="max-w-3xl">
                <JournalEditForm journey={journey} close={() => setOpen(false)} />
            </Modal>
        </>
    );
}

const JournalEditForm = ({ journey, close }) => {
    const dispatch = useDispatch();

    const [title, setTitle] = useState(journey.title);
    const [description, setDescription] = useState(journey.description);
    const [category, setCategory] = useState(CATEGORIES.includes(journey.category) ? journey.category : "custom");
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
                category: category === "custom" ? custom.trim() : category,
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

    const addChapter = () => setChapters([...chapters, { id: `chapter-${Date.now()}`, number: String(chapters.length + 1).padStart(2, "0"), title: "", entries: [] }]);

    return (
        <form className="space-y-5" onSubmit={onSubmit}>
            <CoverField value={cover} onChange={setCover} />
            <Field label="Title">
                <input required value={title} onChange={(e) => setTitle(e.target.value)} className={fieldCls} />
            </Field>
            <Field label="Description">
                <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className={`${fieldCls} resize-none`} />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                    <Field label="Category">
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className={fieldCls}>
                            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                            <option value="custom">Custom category…</option>
                        </select>
                    </Field>
                    {category === "custom" && (
                        <input required aria-label="Custom category" value={custom} onChange={(e) => setCustom(e.target.value)} className={fieldCls} />
                    )}
                </div>
                <Field label="Status">
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${fieldCls} capitalize`}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                </Field>
                <Field label="Visibility">
                    <select value={visibility} onChange={(e) => setVisibility(e.target.value)} className={fieldCls}>
                        {VISIBILITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                </Field>
                <CommentsField value={comments} onChange={setComments} />
            </div>

            <Field label="Tags (comma separated)">
                <input value={tags} onChange={(e) => setTags(e.target.value)} className={fieldCls} />
            </Field>

            {/* Chapters: removing one moves its entries to the first chapter */}
            <div className="space-y-2">
                <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Chapters</span>
                {chapters.map((c, i) => (
                    <div key={c.id} className="flex items-center gap-2">
                        <span className="w-14 shrink-0 rounded-sm bg-zinc-100 py-2.5 text-center border border-zinc-300 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">Ch. {i + 1}</span>
                        <input required aria-label={`Chapter ${i + 1} title`} value={c.title} className={fieldCls}
                            onChange={(e) => setChapters(chapters.map((ch) => ch.id === c.id ? { ...ch, title: e.target.value } : ch))} />
                        <button type="button" aria-label={`Remove chapter ${i + 1}`} onClick={() => setChapters(chapters.filter((ch) => ch.id !== c.id))}
                            className="grid size-9 shrink-0 place-items-center rounded-sm text-[#71717a] hover:bg-zinc-300/60 hover:text-[#ef4444] transition-colors">
                            <X className="size-4" />
                        </button>
                    </div>
                ))}
                <button type="button" onClick={addChapter}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-zinc-100 px-2.5 py-1.5 border border-zinc-300 hover:border-zinc-500 text-xs font-medium transition-colors">
                    <Plus className="size-3.5" /> Add chapter
                </button>
            </div>

            <ProgressField value={progress} onChange={setProgress} />

            {error && <p role="alert" className="text-sm text-[#ef4444]">{error}</p>}

            <FormActions onCancel={close} />
        </form>
    );
}

export const FormActions = ({ onCancel, label = "Save changes" }) => {
    return (
        <div className="flex justify-end gap-2 border-t border-black/8 pt-4">
            <button type="button" onClick={onCancel} className="rounded-sm px-3 py-2 text-sm font-medium text-[#71717a] hover:bg-zinc-300/60 hover:text-[#18181b] transition-colors">Cancel</button>
            <button type="submit" className="inline-flex items-center gap-2 rounded-sm bg-[#18181b] py-2 pl-2 pr-3 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
                <Save className="size-4" strokeWidth={2.25} /> {label}
            </button>
        </div>
    );
}

export default JournalEditDialog;
