import { initialsOf } from "./journalAdapters";

// Types behind each API filter, the same lists as NOTIFICATION_FILTERS in the API.
// "comments" leaves replies out: they have their own "replies" filter in the API (item 14 is still open)
export const FILTER_TYPES = {
    connections: ["connection_request", "connection_accepted"],
    journals: [
        "journey_followed", "follow_request", "follow_approved", "follow_approved_summary", "follow_removed",
        "journal_access_changed", "journal_deleted", "journal_created", "journey_entry", "journey_completed", "journal_comment",
    ],
    posts: ["post_likes", "post_comment"],
    comments: ["post_comment", "journal_comment"],
    replies: ["comment_reply"],
};

// API row (as cached) -> does it belong in the list for this filter
export const matchesFilter = (row, filter) => {
    if (filter === "all") return true;
    if (filter === "unread") return !row.isRead;
    return (FILTER_TYPES[filter] ?? []).includes(row.type);
};

const DELETED_USER = { id: null, fullName: "Deleted User", avatar: null, initials: "?" };

// avatar is null when the user has no picture: Avatar shows the initials instead
const person = (user) => user ? {
    id: String(user._id),
    fullName: user.fullName,
    avatar: user.pfp || null,
    initials: initialsOf(user),
} : null;

const DAY_MS = 24 * 60 * 60 * 1000;
const startOfDay = (date) => { const d = new Date(date); d.setHours(0, 0, 0, 0); return d; };

// group: "Today" | "Yesterday" | "This Week" (2-6 days ago) | "Earlier"
// timestamp: "32m", "1h", "Yesterday, 18:40", "Tue", "May 14" ("May 14, 2025" in another year)
export const timeGroupOf = (iso, now = new Date()) => {
    const at = new Date(iso);
    const days = Math.round((startOfDay(now) - startOfDay(at)) / DAY_MS);

    if (days <= 0) {
        const minutes = Math.max(0, Math.floor((now - at) / 60000));
        return { group: "Today", timestamp: minutes < 1 ? "now" : minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h` };
    }
    if (days === 1) {
        return { group: "Yesterday", timestamp: `Yesterday, ${at.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}` };
    }
    if (days < 7) return { group: "This Week", timestamp: at.toLocaleDateString(undefined, { weekday: "short" }) };

    const year = at.getFullYear() !== now.getFullYear() ? { year: "numeric" } : {};
    return { group: "Earlier", timestamp: at.toLocaleDateString(undefined, { month: "short", day: "numeric", ...year }) };
};

// comment_reply goes to the comment's author and to everyone who already replied in the thread
const replyContext = (row) => {
    const where = row.entry?.title ?? row.journal?.title ?? "a journal";
    return row.parentComment?.isYours ? `your comment on “${where}”` : `a thread you replied to on “${where}”`;
};

// API notification row -> the shape the notification rows render. Time labels depend on now, so rows are adapted when shown.
// Covers come with the image routes (API item 7): cover stays null and the rows show their placeholder.
export const toNotification = (row, now = new Date()) => {
    const author = row.authorName ? { id: null, fullName: row.authorName, avatar: null, initials: initialsOf({ fullName: row.authorName }) } : null;

    return {
        id: String(row._id),
        type: row.type,
        unread: !row.isRead,
        accepted: Boolean(row.accepted),
        ...timeGroupOf(row.updatedAt, now),
        from: person(row.actor) ?? author ?? DELETED_USER, // journal_deleted has no actor, only the author's name
        people: (row.actors ?? []).map(person).filter(Boolean),
        totalCount: row.actorCount ?? 0,
        journalId: row.journal?._id ? String(row.journal._id) : null,
        entryId: row.entry?._id ? String(row.entry._id) : null,
        journeyTitle: row.journal?.title ?? row.journalTitle ?? "",
        entryTitle: row.entry?.title ?? row.journal?.title ?? "", // a journal comment has no entry
        entryExcerpt: row.entry?.excerpt ?? "",
        postTitle: row.entry?.title ?? "",
        comment: row.comment?.text ?? "",
        reply: row.comment?.text ?? "",
        context: row.type === "comment_reply" ? replyContext(row) : "",
        change: row.change,
        cover: null,
    };
};
