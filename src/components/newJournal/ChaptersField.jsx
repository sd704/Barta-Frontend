import { Plus, X } from "lucide-react";
import { fieldCls } from "../../utils/journalMeta";

// chapters: string[] of titles, used when creating a new journey
const ChaptersField = ({ chapters, onChange }) => {
    return (
        <div className="space-y-2">
            {chapters.map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                    <span className="w-14 shrink-0 rounded-sm bg-zinc-200 py-2.5 text-center border border-zinc-300 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">Ch. {i + 1}</span>
                    <input value={c} onChange={(e) => onChange(chapters.map((x, j) => (j === i ? e.target.value : x)))} placeholder="Chapter title" className={fieldCls} />
                    {i === chapters.length - 1 ? (
                        <button type="button" onClick={() => onChange([...chapters, ""])} aria-label="Add next chapter"
                            className="grid size-9 shrink-0 place-items-center rounded-sm bg-[#18181b] text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
                            <Plus className="size-4" />
                        </button>
                    ) : (
                        <button type="button" onClick={() => onChange(chapters.filter((_, j) => j !== i))} aria-label={`Remove chapter ${i + 1}`}
                            className="grid size-9 shrink-0 place-items-center rounded-sm bg-zinc-100 border border-zinc-300 hover:border-zinc-500 text-[#71717a] transition-colors">
                            <X className="size-4" />
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default ChaptersField;
