// Small mono tag chips
const TagList = ({ tags, className = "" }) => {
    if (!tags?.length) return null;
    return (
        <div className={`flex flex-wrap gap-1.5 ${className}`}>
            {tags.map(t => (
                <span key={t} className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-100 px-2 py-1 text-[#18181b]/70">{t}</span>
            ))}
        </div>
    );
}

export default TagList;
