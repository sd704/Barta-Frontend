import Toggle from "./Toggle";
import ChaptersField from "./ChaptersField";

// "Organise into chapters" switch, the chapter list shows when it is on
const ChapterSetup = ({ enabled, onEnabled, chapters, onChapters }) => {
    return (
        <div className="space-y-3">
            <div className="flex items-center gap-3">
                <Toggle checked={enabled} onChange={onEnabled} label="Organise into chapters" />
                <button type="button" onClick={() => onEnabled(!enabled)} className="text-sm font-medium">Organise into chapters</button>
            </div>
            {enabled && <ChaptersField chapters={chapters} onChange={onChapters} />}
        </div>
    );
}

export default ChapterSetup;
