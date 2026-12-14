import { useState } from "react";
import { X } from "lucide-react";
import FieldLabel from "./FieldLabel";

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
            <FieldLabel>Tags ({tags.length}/{max})</FieldLabel>
            <div className="flex min-h-11 w-full flex-wrap items-center gap-2 rounded-full bg-page px-4 py-2 shadow-inset transition-shadow duration-200 focus-within:shadow-inset-focus">
                {tags.map((t) => (
                    <span key={t} className="micro flex items-center gap-1 rounded-full bg-card px-3 py-1 text-ink-2">
                        {t}
                        <button type="button" aria-label={`Remove ${t}`} title={`Remove ${t}`} onClick={() => onChange(tags.filter((x) => x !== t))}
                            className="transition-colors hover:text-danger">
                            <X className="size-3" aria-hidden="true" />
                        </button>
                    </span>
                ))}
                {tags.length < max && (
                    <input value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={add}
                        onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } }}
                        placeholder={tags.length ? "Add tag…" : "Type a tag, press Enter"}
                        className="min-w-28 flex-1 bg-transparent py-1 font-mono text-sm text-ink placeholder:text-faint focus:outline-none" />
                )}
            </div>
        </div>
    );
}

export default TagsField;
