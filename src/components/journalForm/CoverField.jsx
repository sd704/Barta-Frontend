import { ImagePlus, X } from "lucide-react";
import FieldLabel from "./FieldLabel";
import IconButton from "../common/IconButton";

// Stores a local object URL for preview, swap for an upload call when the API exists
const CoverField = ({ value, onChange }) => {
    return (
        <div>
            <FieldLabel>Cover image</FieldLabel>
            {value ? (
                <div className="relative aspect-16/7 overflow-hidden rounded-2xl">
                    <img src={value} alt="Cover preview" className="size-full object-cover" />
                    <IconButton icon={X} label="Remove Cover" variant="plain" size="sm" onClick={() => onChange(null)} className="absolute right-3 top-3" />
                </div>
            ) : (
                <label className="flex aspect-16/7 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-faint bg-page text-muted shadow-inset transition-colors hover:border-muted hover:text-ink">
                    <ImagePlus className="size-6" aria-hidden="true" />
                    <span className="micro text-inherit">Upload cover</span>
                    <input type="file" accept="image/*" className="sr-only"
                        onChange={(e) => { const f = e.target.files?.[0]; if (f) onChange(URL.createObjectURL(f)); }} />
                </label>
            )}
        </div>
    );
}

export default CoverField;
