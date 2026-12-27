import { lazy, Suspense, useState } from "react";
import { Eye, Pencil } from "lucide-react";
import Segmented from "../common/Segmented";
import LoadingDots from "../common/LoadingDots";

// The markdown renderer is the heaviest dependency on the form pages, so it only loads once Preview is opened
const MarkdownBody = lazy(() => import("../common/MarkdownBody"));

const MODES = [
    { value: "write", label: "Write", Icon: Pencil },
    { value: "preview", label: "Preview", Icon: Eye },
];

// Inset surface with the toolbar inside it
const MarkdownEditor = ({ value, onChange }) => {
    const [mode, setMode] = useState("write");
    return (
        <div className="overflow-hidden rounded-2xl bg-page shadow-inset transition-shadow duration-200 focus-within:shadow-inset-focus">
            <div className="flex items-center justify-between border-b border-divider px-4 py-2">
                <span className="label">Markdown</span>
                <Segmented size="sm" options={MODES} value={mode} onChange={setMode} label="Editor mode" />
            </div>
            {mode === "preview" ? (
                <div className="@container min-h-72 p-4">
                    {value.trim()
                        ? <Suspense fallback={<LoadingDots />}><MarkdownBody>{value}</MarkdownBody></Suspense>
                        : <p className="text-muted">Nothing to preview yet.</p>}
                </div>
            ) : (
                <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={14}
                    placeholder={"## What happened today\n\nWrite in **markdown** — lists, > quotes, `code`, - [ ] checklists…"}
                    className="block min-h-72 w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed text-ink placeholder:text-faint focus:outline-none" />
            )}
        </div>
    );
}

export default MarkdownEditor;
