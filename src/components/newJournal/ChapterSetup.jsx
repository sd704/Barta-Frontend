import Toggle from "../common/Toggle";
import ChaptersField from "./ChaptersField";

// "Organise into chapters" switch, the chapter list shows when it is on
const ChapterSetup = ({ enabled, onEnabled, chapters, onChapters }) => {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
                <Toggle checked={enabled} onChange={onEnabled} label="Organise into chapters" />
                <button type="button" onClick={() => onEnabled(!enabled)} className="text-sm font-medium text-ink">Organise into chapters</button>
            </div>
            {enabled && <ChaptersField chapters={chapters} onChange={onChapters} />}
        </div>
    );
}

export default ChapterSetup;
