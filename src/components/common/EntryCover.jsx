const EntryCover = ({ src, alt = "" }) => {
    if (!src) return null;
    return (
        <div className="mb-12 aspect-video overflow-hidden rounded-lg border border-black/8 bg-[#efeeea]">
            <img src={src} alt={alt} draggable={false} className="size-full object-cover" />
        </div>
    );
}

export default EntryCover;
