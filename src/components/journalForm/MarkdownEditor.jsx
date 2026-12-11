import { useState } from "react";
import { Eye, Pencil } from "lucide-react";
import MarkdownBody from "../common/MarkdownBody";

const MODES = [
    { on: false, label: "Write", Icon: Pencil },
    { on: true, label: "Preview", Icon: Eye },
];

const MarkdownEditor = ({ value, onChange }) => {
    const [preview, setPreview] = useState(false);
    return (
        <div className="overflow-hidden rounded-md bg-zinc-100 border border-zinc-300 focus-within:border-zinc-500 transition-colors">
            <div className="flex items-center justify-between border-b border-black/8 bg-zinc-200/60 px-3 py-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Markdown</span>
                <div className="flex gap-1 rounded-sm bg-zinc-200 p-0.5">
                    {MODES.map(({ on, label, Icon }) => (
                        <button key={label} type="button" onClick={() => setPreview(on)} aria-pressed={preview === on}
                            className={`flex items-center gap-1.5 rounded-xs px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${preview === on ? "bg-white text-[#18181b] shadow-sm" : "text-[#71717a] hover:text-[#18181b]"}`}>
                            <Icon className="size-3" /> {label}
                        </button>
                    ))}
                </div>
            </div>
            {preview ? (
                <div className="min-h-72 px-5 py-4">
                    {value.trim() ? <MarkdownBody>{value}</MarkdownBody> : <p className="text-[#71717a]">Nothing to preview yet.</p>}
                </div>
            ) : (
                <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={14}
                    placeholder={"## What happened today\n\nWrite in **markdown** — lists, > quotes, `code`, - [ ] checklists…"}
                    className="block min-h-72 w-full resize-y bg-transparent px-5 py-4 font-mono text-sm leading-relaxed placeholder:text-[#71717a]/60 focus:outline-none" />
            )}
        </div>
    );
}

export default MarkdownEditor;
