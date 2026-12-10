import { author } from "../components/journeyComponents/JourneyData";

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

// Replies nest under their parent at any depth
export const addReplyComment = (list, parentId, body) => list.map((c) => c.id === parentId
    ? { ...c, replies: [...(c.replies ?? []), newComment(body)] }
    : { ...c, replies: c.replies ? addReplyComment(c.replies, parentId, body) : c.replies });

export const editCommentBody = (list, id, body) => list.map((c) => c.id === id
    ? { ...c, body, timeAgo: "Just now", edited: true }
    : { ...c, replies: c.replies ? editCommentBody(c.replies, id, body) : c.replies });

// Deleting a parent removes the whole thread
export const removeComment = (list, id) => list.flatMap((c) => c.id === id
    ? []
    : [{ ...c, replies: c.replies ? removeComment(c.replies, id) : c.replies }]);

export const countComments = (list) => list.reduce((n, c) => n + 1 + countComments(c.replies ?? []), 0);
