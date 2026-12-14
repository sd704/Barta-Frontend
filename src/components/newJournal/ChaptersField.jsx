import { Plus, X } from "lucide-react";
import { Input } from "../common/Field";
import IconButton from "../common/IconButton";

// chapters: string[] of titles, used when creating a new journey
const ChaptersField = ({ chapters, onChange }) => {
    return (
        <div className="flex flex-col gap-3">
            {chapters.map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                    <span className="micro grid h-11 w-16 shrink-0 place-items-center rounded-full bg-card text-ink-2">Ch. {i + 1}</span>
                    <Input value={c} onChange={(e) => onChange(chapters.map((x, j) => (j === i ? e.target.value : x)))} placeholder="Chapter title" aria-label={`Chapter ${i + 1} title`} />
                    {i === chapters.length - 1 ? (
                        <IconButton icon={Plus} label="Add Chapter" size="sm" onClick={() => onChange([...chapters, ""])}
                            className="bg-ink text-on-ink shadow-ink hover:bg-ink-hover hover:text-on-ink" />
                    ) : (
                        <IconButton icon={X} label={`Remove Chapter ${i + 1}`} size="sm" onClick={() => onChange(chapters.filter((_, j) => j !== i))}
                            className="text-muted hover:text-danger" />
                    )}
                </div>
            ))}
        </div>
    );
}

export default ChaptersField;
