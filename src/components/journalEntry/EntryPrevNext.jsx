import PrevNextCard from "./PrevNextCard";

const EntryPrevNext = ({ prev, next, slug }) => {
    return (
        <div className="mt-16 pt-12 border-t border-divider grid grid-cols-1 medium:grid-cols-2 gap-6">
            <PrevNextCard side="prev" entry={prev} slug={slug} />
            <PrevNextCard side="next" entry={next} slug={slug} />
        </div>
    );
}

export default EntryPrevNext;
