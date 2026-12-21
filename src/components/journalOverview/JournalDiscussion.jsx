import ApiCommentsSection from "../comments/ApiCommentsSection";

// Comments on the journal as a whole. isOwner: the author can hide comments
const JournalDiscussion = ({ journey, isOwner, onError }) => {
    return (
        <ApiCommentsSection
            scope={{ jid: journey.id }}
            canModerate={isOwner}
            onError={onError}
            heading={`Discussion · ${journey.title}`}
            emptyHint="No discussion yet. Say something about this journey."
            closedNote="The author has turned off new comments on this journal."
        />
    );
}

export default JournalDiscussion;
