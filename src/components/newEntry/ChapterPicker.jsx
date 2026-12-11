import FieldLabel from "../journalForm/FieldLabel";
import TabBar from "../common/TabBar";
import { fieldCls } from "../../utils/journalMeta";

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
                    <TabBar options={MODES} value={mode} onChange={onMode} label="Chapter" className="inline-flex flex-wrap" />
                </div>
            )}
            {mode === "existing" ? (
                <select value={chapter} onChange={(e) => onChapter(e.target.value)} className={fieldCls}>
                    {chapters.map((c) => <option key={c.id} value={c.id}>Chapter {c.number} · {c.title}</option>)}
                </select>
            ) : (
                <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-sm bg-zinc-200 px-2 py-2.5 border border-zinc-300 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">CH.{nextNum}</span>
                    <input required value={newChapter} onChange={(e) => onNewChapter(e.target.value)}
                        placeholder={hasChapters ? "New chapter title" : "No chapters yet — name your first one"} className={fieldCls} />
                </div>
            )}
        </div>
    );
}

export default ChapterPicker;
