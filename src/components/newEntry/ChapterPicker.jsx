import FieldLabel from "../journalForm/FieldLabel";
import Segmented from "../common/Segmented";
import { Input, Select } from "../common/Field";

const MODES = [{ value: "existing", label: "Existing chapter" }, { value: "new", label: "+ New chapter" }];

// Pick an existing chapter or name a new one (the only option when the journal has no chapters)
const ChapterPicker = ({ chapters, mode, onMode, chapter, onChapter, newChapter, onNewChapter }) => {
    const hasChapters = chapters.length > 0;
    const nextNum = String(chapters.length + 1).padStart(2, "0");

    return (
        <div>
            <FieldLabel>Chapter</FieldLabel>
            {hasChapters && (
                <div className="mb-3">
                    <Segmented options={MODES} value={mode} onChange={onMode} label="Chapter" />
                </div>
            )}
            {mode === "existing" ? (
                <Select value={chapter} onChange={(e) => onChapter(e.target.value)} aria-label="Chapter"
                    options={chapters.map((c) => ({ value: c.id, label: `Chapter ${c.number} · ${c.title}` }))} />
            ) : (
                <div className="flex items-center gap-2">
                    <span className="micro grid h-11 shrink-0 place-items-center rounded-full bg-card px-4 text-ink-2">CH.{nextNum}</span>
                    <Input required value={newChapter} onChange={(e) => onNewChapter(e.target.value)} aria-label="New chapter title" className="min-w-0"
                        placeholder={hasChapters ? "New chapter title" : "No chapters yet — name your first one"} />
                </div>
            )}
        </div>
    );
}

export default ChapterPicker;
