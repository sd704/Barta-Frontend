import ApiCommentsSection from "../comments/ApiCommentsSection";

// ref is the scroll target of the dock's comment button. scope: { jid, eid }
// canModerate: the journal author can hide comments. onError(message): the page shows it in a toast
const EntryComments = ({ ref, scope, canModerate, onError }) => {
    return (
        <div ref={ref} className="scroll-mt-6">
            <ApiCommentsSection scope={scope} canModerate={canModerate} onError={onError}
                closedNote="Comments are not allowed on this entry." />
        </div>
    );
}

export default EntryComments;
