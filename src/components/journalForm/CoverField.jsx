import { useState } from "react";
import imageCompression from "browser-image-compression";
import { ImagePlus, X } from "lucide-react";
import FieldLabel from "./FieldLabel";
import IconButton from "../common/IconButton";

// The API stores covers as a base64 data URL of at most 700000 characters
const MAX_COVER_LENGTH = 700000;
const coverOptions = { maxSizeMB: 0.45, maxWidthOrHeight: 1280, initialQuality: 0.7, useWebWorker: true };

const toDataUrl = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
});

// value: the cover URL or data URL, null without a cover
const CoverField = ({ value, onChange }) => {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const pick = async (file) => {
        if (!file) return;
        setBusy(true);
        setError("");
        try {
            const dataUrl = await toDataUrl(await imageCompression(file, coverOptions));
            if (dataUrl.length > MAX_COVER_LENGTH) throw new Error("too large");
            onChange(dataUrl);
        } catch {
            setError("This image could not be used. Try a smaller PNG, JPEG or WebP.");
        } finally {
            setBusy(false);
        }
    };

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
                    <span className="micro text-inherit">{busy ? "Preparing cover…" : "Upload cover"}</span>
                    <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" disabled={busy}
                        onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
                </label>
            )}
            {error && <p role="alert" className="micro mt-2 text-danger">{error}</p>}
        </div>
    );
}

export default CoverField;
