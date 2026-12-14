const EntryCover = ({ src, alt = "" }) => {
    if (!src) return null;
    return (
        <div className="mb-8 aspect-video overflow-hidden rounded-3xl bg-card">
            <img src={src} alt={alt} draggable={false} className="size-full object-cover" />
        </div>
    );
}

export default EntryCover;
