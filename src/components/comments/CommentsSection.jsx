import CommentsPanel from "./CommentsPanel";
import CommentThread from "./CommentThread";
import useComments from "../../hooks/useComments";

// Session-only comments on mockData entries (Feed). scope -> "entry:id:entryId", base -> seed comments
const CommentsSection = ({ scope, base, ...panel }) => {
    const { comments, total, post, reply, edit, remove } = useComments(scope, base);

    return (
        <CommentsPanel {...panel} comments={comments} total={total} onPost={post}
            renderThread={(c) => <CommentThread key={c.id} comment={c} onReply={reply} onEdit={edit} onDelete={remove} />} />
    );
}

export default CommentsSection;
