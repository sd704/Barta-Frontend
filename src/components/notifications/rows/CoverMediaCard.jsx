import { BookOpen } from "lucide-react";
import cn from "../../../utils/cn";

// Square-ish cover flush to the left edge, title + two-line excerpt on the right; cover on top when the row is narrow
const CoverMediaCard = ({ cover, title, text, children }) => {
    return (
        <div className="mt-4 @container">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-divider bg-card @sm:flex-row">
                {/* The image is positioned inside the cell, so it fills it top to bottom (cropped, never stretched) and can't change the card's height */}
                <div className={cn("relative aspect-video w-full shrink-0 @sm:aspect-auto @sm:min-h-32 @sm:w-32 @sm:self-stretch",
                    cover ? "bg-card" : "grid place-items-center bg-page text-muted")}>
                    {cover
                        ? <img src={cover} alt="" className="absolute inset-0 size-full object-cover" />
                        : <BookOpen className="size-6" aria-hidden="true" />}
                </div>
                <div className="min-w-0 flex-1 p-4 medium:p-5">
                    <p className="font-serif text-lg leading-snug text-ink wrap-break-word">{title}</p>
                    {text && <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{text}</p>}
                    {children}
                </div>
            </div>
        </div>
    );
}

export default CoverMediaCard
