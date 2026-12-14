import cn from "../../utils/cn";

// Small mono tag pills
const TagList = ({ tags, className }) => {
    if (!tags?.length) return null;
    return (
        <div className={cn("flex flex-wrap gap-2", className)}>
            {tags.map(t => (
                <span key={t} className="micro rounded-full bg-card px-3 py-1 text-ink-2">{t}</span>
            ))}
        </div>
    );
}

export default TagList;
