import PrevNextCard from "./PrevNextCard";

const EntryPrevNext = ({ prev, next, slug }) => {
    return (
        <div className="mt-24 pt-10 border-t border-black/8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PrevNextCard side="prev" entry={prev} slug={slug} />
            <PrevNextCard side="next" entry={next} slug={slug} />
        </div>
    );
}

export default EntryPrevNext;
