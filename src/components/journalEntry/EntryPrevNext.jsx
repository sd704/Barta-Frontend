import PrevNextCard from "./PrevNextCard";

const EntryPrevNext = ({ prev, next, journalId }) => {
    return (
        <div className="mt-16 pt-12 border-t border-divider grid grid-cols-1 medium:grid-cols-2 gap-6">
            <PrevNextCard side="prev" entry={prev} journalId={journalId} />
            <PrevNextCard side="next" entry={next} journalId={journalId} />
        </div>
    );
}

export default EntryPrevNext;
