import { Plus, X } from "lucide-react";
import FieldLabel from "./FieldLabel";
import { Input } from "../common/Field";
import Button from "../common/Button";
import IconButton from "../common/IconButton";

// Edit / remove / add chapters of an existing journal. New chapters are marked isNew.
// Removing a chapter deletes its entries on save; original is the saved list, used to warn about that
const ChapterListEditor = ({ chapters, onChange, original = [] }) => {
    const rename = (id, title) => onChange(chapters.map((ch) => ch.id === id ? { ...ch, title } : ch));
    const remove = (id) => onChange(chapters.filter((ch) => ch.id !== id));
    const add = () => onChange([...chapters, { id: `new-${Date.now()}`, isNew: true, number: String(chapters.length + 1).padStart(2, "0"), title: "", entries: [] }]);

    const removed = original.filter((o) => !chapters.some((c) => c.id === o.id));
    const lostEntries = removed.reduce((n, c) => n + c.entries.length + (c.hiddenCount ?? 0), 0);

    return (
        <div>
            <FieldLabel>Chapters</FieldLabel>
            <div className="flex flex-col items-start gap-3">
                {chapters.map((c, i) => (
                    <div key={c.id} className="flex w-full items-center gap-2">
                        <span className="micro grid h-11 w-16 shrink-0 place-items-center rounded-full bg-card text-ink-2">Ch. {i + 1}</span>
                        <Input required maxLength={120} aria-label={`Chapter ${i + 1} title`} value={c.title} onChange={(e) => rename(c.id, e.target.value)} className="min-w-0" />
                        <IconButton icon={X} label={`Remove Chapter ${i + 1}`} variant="ghost" size="sm" onClick={() => remove(c.id)} className="hover:text-danger" />
                    </div>
                ))}
                <Button size="sm" icon={Plus} onClick={add}>Add chapter</Button>
                {removed.length > 0 && (
                    <p role="alert" className="micro text-danger">
                        Saving deletes {removed.length} {removed.length === 1 ? "chapter" : "chapters"}
                        {lostEntries > 0 && <> and {lostEntries} {lostEntries === 1 ? "entry" : "entries"} in {removed.length === 1 ? "it" : "them"}</>}.
                    </p>
                )}
            </div>
        </div>
    );
}

export default ChapterListEditor;
