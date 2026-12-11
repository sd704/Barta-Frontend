import CommentsSection from "../comments/CommentsSection";
import { journalComments } from "../../mockData/journals";

// Comments on the journal as a whole
const JournalDiscussion = ({ journey }) => {
    return (
        <section className="mb-24">
            <CommentsSection
                scope={`journal:${journey.slug}`}
                base={journalComments[journey.slug] ?? []}
                heading={`Discussion · ${journey.title}`}
                emptyHint="No discussion yet. Say something about this journey."
            />
        </section>
    );
}

export default JournalDiscussion;
