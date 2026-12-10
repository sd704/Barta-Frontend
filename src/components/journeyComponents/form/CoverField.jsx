import { ImagePlus, X } from "lucide-react";

// Stores a local object URL for preview, swap for an upload call when the API exists
const CoverField = ({ value, onChange }) => {
    return (
        <div>
            <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Cover image</span>
            {value ? (
                <div className="relative aspect-[16/7] overflow-hidden rounded-md border border-black/8">
                    <img src={value} alt="Cover preview" className="size-full object-cover" />
                    <button type="button" onClick={() => onChange(null)} aria-label="Remove cover"
                        className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-zinc-100 border border-zinc-300 hover:border-zinc-500 transition-colors">
                        <X className="size-4" />
                    </button>
                </div>
            ) : (
                <label className="flex aspect-[16/7] cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-zinc-400 bg-zinc-100 text-[#71717a] hover:border-zinc-600 hover:text-[#18181b] transition-colors">
                    <ImagePlus className="size-6" />
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">Upload cover</span>
                    <input type="file" accept="image/*" className="sr-only"
                        onChange={(e) => { const f = e.target.files?.[0]; if (f) onChange(URL.createObjectURL(f)); }} />
                </label>
            )}
        </div>
    );
}

export default CoverField;
