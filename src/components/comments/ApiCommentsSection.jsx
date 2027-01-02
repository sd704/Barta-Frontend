import { useState } from "react";
import { ChevronDown } from "lucide-react";
import CommentsPanel from "./CommentsPanel";
import CommentThread from "./CommentThread";
import ListLoader from "../common/ListLoader";
import Button from "../common/Button";
import { useGetLoggedInUserQuery } from "../../redux/api/userApi";
import {
    useGetCommentsInfiniteQuery, useGetRepliesInfiniteQuery, useCreateCommentMutation, useCreateReplyMutation,
    useUpdateCommentMutation, useHideCommentMutation, useDeleteCommentMutation
} from "../../redux/api/commentApi";
import { toComment } from "../../utils/journalAdapters";
import { apiErrorMessage } from "../../utils/apiError";
import cn from "../../utils/cn";

// The comments posted here that no loaded page holds. A new one is the newest, so it sits past the "Load more" button.
const beyondPages = (list, posted, loaded) => list.hasNextPage ? posted.filter((p) => !loaded.some((c) => c._id === p._id)) : [];

// Asks for the next page of comments or replies. list: the infinite query
const MoreButton = ({ list, label, className }) => (
    <Button variant="ghost" size="sm" className={className} disabled={list.isFetching} onClick={list.fetchNextPage}>
        {list.isFetchingNextPage ? "Loading…" : list.isError ? "Couldn't load more. Try again" : label}
    </Button>
);

// Replies load when the thread is opened. Every reply, including a reply to a reply, is posted under the top-level comment
const ReplyList = ({ parent, scope, open, onToggle, actions, canModerate, meId, posted }) => {
    const list = useGetRepliesInfiniteQuery({ commentId: parent.id, scope }, { skip: !open });
    const loaded = list.data?.pages.flatMap((p) => p.replies) ?? [];
    const thread = (r) => (
        <CommentThread key={r.id} comment={r} depth={1} canModerate={canModerate}
            onReply={(_, text) => actions.reply(parent.id, text)} onEdit={actions.edit} onDelete={actions.remove} onHide={actions.hide} />
    );

    return (
        <div className="mt-4 pl-12">
            <button type="button" onClick={onToggle} aria-expanded={open}
                className="micro inline-flex items-center gap-1.5 transition-colors hover:text-accent pointer-coarse:min-h-11">
                <ChevronDown className={cn("size-3 transition-transform", open && "rotate-180")} aria-hidden="true" />
                {open ? "Hide replies" : `View ${parent.replyCount} ${parent.replyCount === 1 ? "reply" : "replies"}`}
            </button>
            {open && (
                <div className="mt-4 space-y-6">
                    {list.isLoading
                        ? <ListLoader className="min-h-24" />
                        : loaded.map((r) => thread(toComment(r, meId)))}
                    {list.hasNextPage && <MoreButton list={list} label="Show more replies" />}
                    {beyondPages(list, posted.filter((p) => p.parentId === parent.id), loaded).map((r) => thread(toComment(r, meId)))}
                </div>
            )}
        </div>
    );
}

const ApiThread = ({ comment, scope, actions, canModerate, meId, posted }) => {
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
                ? <ReplyList parent={comment} scope={scope} open={open} onToggle={() => setOpen((o) => !o)} actions={actions} canModerate={canModerate} meId={meId} posted={posted} />
                : null} />
    );
}

// Comments of a journal (scope { jid }) or of one entry (scope { jid, eid }) from the API, a page at a time.
// canModerate: the journal author, who can hide comments. onError(message): the page shows it in a toast
const ApiCommentsSection = ({ scope, canModerate = false, onError, closedNote, ...panel }) => {
    const { data: me } = useGetLoggedInUserQuery();
    const list = useGetCommentsInfiniteQuery(scope);
    const [createComment, { isLoading: posting }] = useCreateCommentMutation();
    const [createReply] = useCreateReplyMutation();
    const [updateComment] = useUpdateCommentMutation();
    const [hideComment] = useHideCommentMutation();
    const [deleteComment] = useDeleteCommentMutation();
    const [posted, setPosted] = useState([]); // comments and replies written here, as the API sent them

    // true when the request went through (or what it returned), false after showing why it did not
    const run = async (request, fallback) => {
        try {
            return await request.unwrap() ?? true;
        } catch (err) {
            onError?.(apiErrorMessage(err, fallback));
            return false;
        }
    };

    // What the API confirmed is also written to the posted copies, the pages are loaded again by themselves
    const patch = (commentId, changes) => setPosted((all) => all.map((c) => c._id === commentId ? { ...c, ...changes(c) } : c));
    const keep = (comment) => { if (comment) setPosted((all) => [...all, comment]); return Boolean(comment); };

    const actions = {
        reply: async (commentId, text) => {
            const ok = keep(await run(createReply({ scope, commentId, text }), "Unable to post your reply."));
            if (ok) patch(commentId, (c) => ({ replyCount: c.replyCount + 1 }));
            return ok;
        },
        edit: async (commentId, text) => {
            const ok = Boolean(await run(updateComment({ scope, commentId, text }), "Unable to save your comment."));
            if (ok) patch(commentId, () => ({ text, updatedAt: new Date().toISOString() }));
            return ok;
        },
        remove: async (commentId) => {
            const ok = Boolean(await run(deleteComment({ scope, commentId }), "Unable to delete this comment."));
            if (ok) setPosted((all) => all.filter((c) => c._id !== commentId && c.parentId !== commentId));
            return ok;
        },
        hide: async (commentId, isHidden) => {
            const ok = Boolean(await run(hideComment({ scope, commentId, isHidden }), "Unable to change this comment."));
            if (ok) patch(commentId, () => ({ isHidden }));
            return ok;
        },
    };

    if (list.isLoading) return <ListLoader className="mt-16 min-h-48 border-t border-divider" />;
    if (!list.data) return <p className="mt-16 border-t border-divider pt-12 text-sm text-muted">{apiErrorMessage(list.error, "Comments could not be loaded.")}</p>;

    const first = list.data.pages[0];
    const loaded = list.data.pages.flatMap((p) => p.comments);
    const here = posted.filter((c) => !c.parentId && (scope.eid ? c.entryId === scope.eid : !c.entryId && c.journalId === scope.jid));
    const thread = (c) => <ApiThread key={c.id} comment={c} scope={scope} actions={actions} canModerate={canModerate} meId={me?._id} posted={posted} />;

    return (
        <CommentsPanel {...panel} comments={loaded.map((c) => toComment(c, me?._id))} total={first.total + first.totalReplies} busy={posting}
            canPost={first.commentsOpen} closedNote={closedNote}
            onPost={async (text) => keep(await run(createComment({ scope, text }), "Unable to post your comment."))}
            renderThread={thread}
            footer={list.hasNextPage && <>
                <MoreButton list={list} label="Load more comments" className="self-center" />
                {beyondPages(list, here, loaded).map((c) => thread(toComment(c, me?._id)))}
            </>} />
    );
}

export default ApiCommentsSection;
