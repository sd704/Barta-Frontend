import { Plus, X } from "lucide-react";
import FieldLabel from "./FieldLabel";
import { fieldCls } from "../../utils/journalMeta";

// Edit / remove / add chapters of an existing journal. Removing one moves its entries to the first chapter (see applyJournalChanges)
const ChapterListEditor = ({ chapters, onChange }) => {
    const rename = (id, title) => onChange(chapters.map((ch) => ch.id === id ? { ...ch, title } : ch));
    const remove = (id) => onChange(chapters.filter((ch) => ch.id !== id));
    const add = () => onChange([...chapters, { id: `chapter-${Date.now()}`, number: String(chapters.length + 1).padStart(2, "0"), title: "", entries: [] }]);

    return (
        <div className="space-y-2">
            <FieldLabel>Chapters</FieldLabel>
            {chapters.map((c, i) => (
                <div key={c.id} className="flex items-center gap-2">
                    <span className="w-14 shrink-0 rounded-sm bg-zinc-100 py-2.5 text-center border border-zinc-300 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">Ch. {i + 1}</span>
                    <input required aria-label={`Chapter ${i + 1} title`} value={c.title} className={fieldCls} onChange={(e) => rename(c.id, e.target.value)} />
                    <button type="button" aria-label={`Remove chapter ${i + 1}`} onClick={() => remove(c.id)}
                        className="grid size-9 shrink-0 place-items-center rounded-sm text-[#71717a] hover:bg-zinc-300/60 hover:text-[#ef4444] transition-colors">
                        <X className="size-4" />
                    </button>
                </div>
            ))}
            <button type="button" onClick={add}
                className="inline-flex items-center gap-1.5 rounded-sm bg-zinc-100 px-2.5 py-1.5 border border-zinc-300 hover:border-zinc-500 text-xs font-medium transition-colors">
                <Plus className="size-3.5" /> Add chapter
            </button>
        </div>
    );
}

export default ChapterListEditor;
