import CommentsSection from "../comments/CommentsSection";

// ref is the scroll target of the dock's comment button
const EntryComments = ({ ref, allowed, scope, base }) => {
    return (
        <div ref={ref} className="scroll-mt-6">
            {allowed
                ? <CommentsSection scope={scope} base={base} />
                : <p className="mt-16 border-t border-divider pt-12 text-sm text-muted">Comments are not allowed on this entry.</p>}
        </div>
    );
}

export default EntryComments;
