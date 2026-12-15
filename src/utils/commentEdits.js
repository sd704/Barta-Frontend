import { author } from "../mockData/journals";

// Pure comment-tree operations, every function returns a new list

const newComment = (body) => ({
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    author: author.fullName,
    initials: author.initials,
    timeAgo: "Just now",
    body,
});

export const isMine = (c) => c.author === author.fullName;

export const addComment = (list, body) => [...list, newComment(body)];

// One level of nesting: a reply to a comment, or to any reply in its thread, joins that top-level comment's replies.
// replyTo names the person answered when that is another reply, so the flat thread still shows who is talking to whom
export const addReplyComment = (list, parentId, body) => list.map((c) => {
    if (c.id === parentId) return { ...c, replies: [...(c.replies ?? []), newComment(body)] };
    const target = c.replies?.find((r) => r.id === parentId);
    if (!target) return c;
    return { ...c, replies: [...c.replies, { ...newComment(body), replyTo: target.author }] };
});

export const editCommentBody = (list, id, body) => list.map((c) => c.id === id
    ? { ...c, body, timeAgo: "Just now", edited: true }
    : { ...c, replies: c.replies ? editCommentBody(c.replies, id, body) : c.replies });

// Deleting a parent removes the whole thread
export const removeComment = (list, id) => list.flatMap((c) => c.id === id
    ? []
    : [{ ...c, replies: c.replies ? removeComment(c.replies, id) : c.replies }]);

export const countComments = (list) => list.reduce((n, c) => n + 1 + countComments(c.replies ?? []), 0);
