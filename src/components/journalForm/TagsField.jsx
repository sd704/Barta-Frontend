import { useState } from "react";
import { X } from "lucide-react";
import { fieldCls } from "../../utils/journalMeta";

// Not wrapped in <label>, clicking a remove button inside a label would focus the input instead
const TagsField = ({ tags, onChange, max = 5 }) => {
    const [draft, setDraft] = useState("");

    const add = () => {
        const t = draft.trim().replace(/,$/, "");
        if (t && tags.length < max && !tags.includes(t)) onChange([...tags, t]);
        setDraft("");
    };

    return (
        <div>
            <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Tags ({tags.length}/{max})</span>
            <div className={`${fieldCls} flex flex-wrap items-center gap-1.5 focus-within:border-zinc-500`}>
                {tags.map((t) => (
                    <span key={t} className="flex items-center gap-1 rounded-xs bg-zinc-200 px-2 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#18181b]/70">
                        {t}
                        <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(tags.filter((x) => x !== t))} className="hover:text-[#ef4444] transition-colors">
                            <X className="size-3" />
                        </button>
                    </span>
                ))}
                {tags.length < max && (
                    <input value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={add}
                        onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } }}
                        placeholder={tags.length ? "Add tag…" : "Type a tag, press Enter"}
                        className="min-w-28 flex-1 bg-transparent placeholder:text-zinc-400 focus:outline-none" />
                )}
            </div>
        </div>
    );
}

export default TagsField;
