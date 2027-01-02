import getLastSeenTime from "./getLastSeenTime";

// API view -> UI access: "full" | "titles" (teaser of a subscribed journal) | "hidden" (preview of a selected journal)
const ACCESS_BY_VIEW = { full: "full", teaser: "titles", preview: "hidden" };

// A journal whose author account is gone
export const UNKNOWN_AUTHOR = { fullName: "Journal author", initials: "JA" };

const DAY_MS = 24 * 60 * 60 * 1000;

// Every cover is read through here, so the switch to image routes (API item 7) changes one place
export const coverOf = (obj) => obj?.cover || null;

export const initialsOf = (user) => {
    const first = user?.firstName?.[0] ?? user?.fullName?.split(" ")[0]?.[0] ?? "";
    const last = user?.lastName?.[0] ?? user?.fullName?.split(" ")[1]?.[0] ?? "";
    return (first + last).toUpperCase() || "?";
};

export const authorCardOf = (user) => ({ fullName: user.fullName, initials: initialsOf(user) });

export const toEntry = (e) => ({
    id: e._id,
    journalId: e.journalId,
    chapterId: e.chapterId,
    authorId: e.authorId,
    type: e.type ?? null, // null on a teaser title
    title: e.title,
    preview: e.preview,
    body: e.body, // single entry only, lists come without it
    date: e.createdAt ?? null,
    readingTime: e.readingTime,
    mood: e.mood,
    tags: e.tags ?? [],
    visibility: e.visibility,
    cover: coverOf(e),
    commentsAllowed: e.commentsAllowed,
    likes: e.likeCount ?? 0,
    bookmarks: e.bookmarkCount ?? 0,
    liked: Boolean(e.isLiked), // by the logged-in user, same for saved
    saved: Boolean(e.isSaved),
    commentCount: e.commentCount ?? 0,
});

// API journal (list item or single journal view) -> the journey shape the journal components use.
// Ownership is not known here, see withViewer.
export const toJourney = (j) => {
    const chapters = j.chapters ?? [];
    const readable = chapters.flatMap((c) => (c.entries ?? []).filter((e) => !e.hidden).map(toEntry));
    const end = j.endedAt ? new Date(j.endedAt) : new Date();

    return {
        id: j._id,
        authorId: j.authorId,
        author: j.author ? authorCardOf(j.author) : null, // single journal view and Library only
        followStatus: j.viewer?.followStatus ?? null, // "active" | "pending" | null, single journal view only
        title: j.title,
        description: j.about,
        category: j.category,
        status: j.status,
        visibility: j.visibility,
        pinned: Boolean(j.pinned),
        cover: coverOf(j),
        startedAt: j.createdAt,
        durationDays: Math.max(1, Math.ceil((end - new Date(j.createdAt)) / DAY_MS)),
        progress: j.progress ?? 0,
        followers: j.followerCount ?? 0,
        entryCount: j.entryCount ?? 0,
        milestoneCount: j.milestoneCount ?? 0,
        commentCount: j.commentCount ?? 0,
        commentsAllowed: j.commentsAllowed,
        lastUpdated: j.lastEntryAt ?? j.updatedAt,
        aiSummary: j.aiSummary ?? "",
        view: j.view ?? "full",
        access: ACCESS_BY_VIEW[j.view ?? "full"],
        chapters: chapters.map((c, i) => {
            const list = c.entries ?? [];
            return {
                id: c._id,
                number: String(i + 1).padStart(2, "0"),
                title: c.title,
                entries: list.filter((e) => !e.hidden).map((e) => e._id),
                // Entries this reader cannot open: counted by the API on a preview or teaser, marked hidden on a full view
                hiddenCount: c.hiddenEntryCount ?? list.filter((e) => e.hidden).length,
            };
        }),
        entries: readable,
    };
};

// A followed journal (Library). The API populates the author, and a followed journal is never the reader's own.
export const toLibraryJourney = (j) => {
    const journey = toJourney(j);
    const author = journey.author ?? UNKNOWN_AUTHOR;
    return { ...journey, owner: author, by: author };
};

// The small card of a parent journal that comes with bookmarks.
// A bookmark is never on the reader's own entry, so owner is always set.
const toJournalCard = (j) => ({
    id: j._id,
    title: j.title,
    visibility: j.visibility,
    category: j.category,
    cover: coverOf(j),
    owner: j.author ? authorCardOf(j.author) : UNKNOWN_AUTHOR,
});

// A bookmark (Library). The API sends a small card of the parent journal, not the whole journal.
export const toSavedEntry = (b) => ({
    journey: toJournalCard(b.journal),
    entry: toEntry(b),
});

// The bookmarks of one journal. items are its newest, count is all of them, nextCursor loads the rest.
export const toFolder = (f) => ({
    journey: toJournalCard(f.journal),
    count: f.count,
    items: f.entries.map(toSavedEntry),
    nextCursor: f.nextCursor,
});

// owner is unset on the logged-in user's own journals, the way the components tell the author apart
export const withViewer = (journey, me) => {
    if (!journey || !me) return journey;
    const mine = String(journey.authorId) === String(me._id);
    const author = journey.author ?? UNKNOWN_AUTHOR;
    return { ...journey, owner: mine ? undefined : author, by: mine ? authorCardOf(me) : author };
};

export const toComment = (c, meId) => ({
    id: c._id,
    parentId: c.parentId,
    authorId: c.author?._id ?? null, // absent for a deleted user
    author: c.author?.fullName ?? "Deleted User",
    initials: initialsOf(c.author),
    timeAgo: getLastSeenTime(c.createdAt),
    body: c.text,
    edited: new Date(c.updatedAt) - new Date(c.createdAt) > 1000,
    isMine: Boolean(meId) && String(c.author?._id) === String(meId),
    isHidden: Boolean(c.isHidden),
    replyCount: c.replyCount ?? 0,
});

export const toFollower = (f) => ({
    id: f.user._id,
    name: f.user.fullName,
    initials: initialsOf(f.user),
    about: f.user.about,
    status: f.status,
    since: f.followedAt,
});
