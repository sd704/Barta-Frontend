import { useState } from "react";
import { ChevronDown } from "lucide-react";
import CommentsPanel from "./CommentsPanel";
import CommentThread from "./CommentThread";
import ListLoader from "../common/ListLoader";
import { useGetLoggedInUserQuery } from "../../redux/api/userApi";
import {
    useGetCommentsQuery, useGetRepliesQuery, useCreateCommentMutation, useCreateReplyMutation,
    useUpdateCommentMutation, useHideCommentMutation, useDeleteCommentMutation
} from "../../redux/api/commentApi";
import { toComment } from "../../utils/journalAdapters";
import { apiErrorMessage } from "../../utils/apiError";
import cn from "../../utils/cn";

// Replies load when the thread is opened. Every reply, including a reply to a reply, is posted under the top-level comment
const ReplyList = ({ parent, scope, open, onToggle, actions, canModerate, meId }) => {
    const { data, isLoading } = useGetRepliesQuery({ commentId: parent.id, scope }, { skip: !open });
    const replies = (data ?? []).map((r) => toComment(r, meId));

    return (
        <div className="mt-4 pl-12">
            <button type="button" onClick={onToggle} aria-expanded={open}
                className="micro inline-flex items-center gap-1.5 transition-colors hover:text-accent pointer-coarse:min-h-11">
                <ChevronDown className={cn("size-3 transition-transform", open && "rotate-180")} aria-hidden="true" />
                {open ? "Hide replies" : `View ${parent.replyCount} ${parent.replyCount === 1 ? "reply" : "replies"}`}
            </button>
            {open && (
                <div className="mt-4 space-y-6">
                    {isLoading
                        ? <ListLoader className="min-h-24" />
                        : replies.map((r) => (
                            <CommentThread key={r.id} comment={r} depth={1} canModerate={canModerate}
                                onReply={(_, text) => actions.reply(parent.id, text)} onEdit={actions.edit} onDelete={actions.remove} onHide={actions.hide} />
                        ))}
                </div>
            )}
        </div>
    );
}

const ApiThread = ({ comment, scope, actions, canModerate, meId }) => {
    const [open, setOpen] = useState(false);

    // Opening the thread after a reply shows the new reply
    const reply = async (_, text) => {
        const ok = await actions.reply(comment.id, text);
        if (ok) setOpen(true);
        return ok;
    };

    return (
        <CommentThread comment={comment} onReply={reply} onEdit={actions.edit} onDelete={actions.remove} onHide={actions.hide} canModerate={canModerate}
            repliesSlot={comment.replyCount > 0
                ? <ReplyList parent={comment} scope={scope} open={open} onToggle={() => setOpen((o) => !o)} actions={actions} canModerate={canModerate} meId={meId} />
                : null} />
    );
}

// Comments of a journal (scope { jid }) or of one entry (scope { jid, eid }) from the API.
// canModerate: the journal author, who can hide comments. onError(message): the page shows it in a toast
const ApiCommentsSection = ({ scope, canModerate = false, onError, closedNote, ...panel }) => {
    const { data: me } = useGetLoggedInUserQuery();
    const { data, isLoading, error } = useGetCommentsQuery(scope);
    const [createComment, { isLoading: posting }] = useCreateCommentMutation();
    const [createReply] = useCreateReplyMutation();
    const [updateComment] = useUpdateCommentMutation();
    const [hideComment] = useHideCommentMutation();
    const [deleteComment] = useDeleteCommentMutation();

    // true when the request went through, false after showing why it did not
    const run = async (request, fallback) => {
        try {
            await request.unwrap();
            return true;
        } catch (err) {
            onError?.(apiErrorMessage(err, fallback));
            return false;
        }
    };

    const actions = {
        reply: (commentId, text) => run(createReply({ scope, commentId, text }), "Unable to post your reply."),
        edit: (commentId, text) => run(updateComment({ scope, commentId, text }), "Unable to save your comment."),
        remove: (commentId) => run(deleteComment({ scope, commentId }), "Unable to delete this comment."),
        hide: (commentId, isHidden) => run(hideComment({ scope, commentId, isHidden }), "Unable to change this comment."),
    };

    if (isLoading) return <ListLoader className="mt-16 min-h-48 border-t border-divider" />;
    if (error) return <p className="mt-16 border-t border-divider pt-12 text-sm text-muted">{apiErrorMessage(error, "Comments could not be loaded.")}</p>;

    const comments = data.comments.map((c) => toComment(c, me?._id));
    const total = data.total + comments.reduce((n, c) => n + c.replyCount, 0);

    return (
        <CommentsPanel {...panel} comments={comments} total={total} busy={posting}
            canPost={data.commentsOpen} closedNote={closedNote}
            onPost={(text) => run(createComment({ scope, text }), "Unable to post your comment.")}
            renderThread={(c) => <ApiThread key={c.id} comment={c} scope={scope} actions={actions} canModerate={canModerate} meId={me?._id} />} />
    );
}

export default ApiCommentsSection;
