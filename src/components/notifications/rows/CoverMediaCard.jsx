// Cover on the left, title + two-line excerpt on the right
const CoverMediaCard = ({ cover, title, text, children }) => {
    return (
        <div className="mt-4 flex gap-4 overflow-hidden rounded-xl border border-[#DCD7CF] bg-[#FDFAF4]/60">
            {/* The image is positioned inside the cell, so it fills it top to bottom (cropped, never stretched) and can't change the card's height */}
            <div className="relative min-h-24 w-28 shrink-0 sm:min-h-28 sm:w-32">
                <img src={cover} alt="" className="absolute inset-0 size-full object-cover" />
            </div>
            <div className="min-w-0 flex-1 py-3 pr-4">
                <p className="font-serif text-[18px] leading-snug text-[#201914]">{title}</p>
                <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-[#6B6159]">{text}</p>
                {children}
            </div>
        </div>
    );
}

export default CoverMediaCard
