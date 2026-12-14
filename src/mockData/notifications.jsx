// export type TimeGroup = "Today" | "Yesterday" | "This Week" | "Earlier";

// Notification types the API sends (Barta-API NOTIFICATION_TYPES), plus "mention" which is UI-only for now.
// Journal-related ones feed the "Journals" filter, same list as NOTIFICATION_FILTERS.journals in the API.
export const JOURNAL_TYPES = [
    "journey_followed", "follow_request", "follow_approved", "follow_approved_summary", "follow_removed",
    "journal_access_changed", "journal_deleted", "journal_created", "journey_entry", "journey_completed", "journal_comment",
];

const p = (fullName, handle, seed) => ({ fullName, handle, avatar: `https://i.pravatar.cc/120?u=${seed}`, });

const maya = p("Maya Lindgren", "mayal", "maya-l");
const idris = p("Idris Okafor", "idris", "idris-o");
const sora = p("Sora Tanabe", "sora", "sora-t");
const eli = p("Eli Brandt", "elib", "eli-b");
const noor = p("Noor Hassan", "noor", "noor-h");
const june = p("June Park", "junep", "june-p");
const theo = p("Theo Marchetti", "theo", "theo-m");
const ines = p("Inès Caron", "ines", "ines-c");
const kavi = p("Kavi Rao", "kavi", "kavi-r");

const SAIL = "https://images.unsplash.com/photo-1500627964684-141351970a7f?w=800&q=80";
const VESPA = "https://images.unsplash.com/photo-1558981852-426c6c22a060?w=800&q=80";
const BOOKS = "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&q=80";

export const notifications = [
    {
        id: "n1",
        type: "journey_entry",
        unread: true,
        timestamp: "32m",
        group: "Today",
        from: maya,
        journeyTitle: "Learning to Sail the Hebrides",
        entryTitle: "Day 14 — The first solo tack",
        entryExcerpt:
            "The wind shifted just past Tobermory and for the first time it felt less like fighting and more like listening.",
        cover: SAIL,
    },
    {
        id: "n2",
        type: "connection_request",
        unread: true,
        timestamp: "1h",
        group: "Today",
        from: idris,
        mutuals: 4,
        note: "We met briefly at the Lagos writing circle — would love to follow along.",
    },
    {
        id: "n3",
        type: "post_likes",
        unread: true,
        timestamp: "2h",
        group: "Today",
        postTitle: "On keeping a slow notebook in a fast year",
        people: [sora, eli, noor, june, theo],
        totalCount: 24,
    },
    {
        id: "n14",
        type: "follow_request",
        unread: true,
        timestamp: "3h",
        group: "Today",
        journeyTitle: "Notes from the second week of quiet",
        people: [kavi, noor, theo],
        totalCount: 3,
    },
    {
        id: "n4",
        type: "mention",
        unread: false,
        timestamp: "4h",
        group: "Today",
        from: ines,
        where: "in a comment on Theo's journey",
        excerpt:
            "…this reminds me of what @you wrote about returning to the same trail in different weather.",
    },
    {
        id: "n15",
        type: "journey_completed",
        unread: false,
        timestamp: "5h",
        group: "Today",
        from: june,
        journeyTitle: "Rebuilding a 1962 Vespa",
        entryCount: 41,
        cover: VESPA,
    },
    {
        id: "n5",
        type: "comment_reply",
        unread: false,
        timestamp: "7h",
        group: "Today",
        from: kavi,
        context: "your reply on “A small room, a long winter”",
        reply: "Yes — exactly that. I've been keeping the same hour every morning for a year now.",
    },
    {
        id: "n16",
        type: "follow_approved",
        unread: false,
        timestamp: "9h",
        group: "Today",
        from: noor,
        journeyTitle: "A Year Without New Books",
        description:
            "Twelve months with only the shelves at home, and what re-reading old favourites says about who I've become.",
        cover: BOOKS,
    },
    {
        id: "n6",
        type: "connection_accepted",
        unread: false,
        timestamp: "Yesterday, 18:40",
        group: "Yesterday",
        from: sora,
    },
    {
        id: "n7",
        type: "journal_comment",
        unread: false,
        timestamp: "Yesterday, 14:12",
        group: "Yesterday",
        from: eli,
        entryTitle: "Notes from the second week of quiet",
        comment:
            "The bit about leaving the phone in another room — I've been trying the same thing. It's harder than I expected.",
    },
    {
        id: "n17",
        type: "journal_created",
        unread: false,
        timestamp: "Yesterday, 11:30",
        group: "Yesterday",
        from: maya,
        journeyTitle: "Charting the Outer Isles",
        category: "Travel",
        description:
            "A season of small crossings: tides, weather windows and the people who keep the harbours alive.",
        cover: SAIL,
    },
    {
        id: "n8",
        type: "journey_followed",
        unread: false,
        timestamp: "Yesterday, 09:02",
        group: "Yesterday",
        from: june,
        journeyTitle: "Rebuilding a 1962 Vespa",
        description:
            "A rusted frame, a borrowed garage and slow weekends learning how an old machine wants to be put back together.",
        cover: VESPA,
    },
    {
        id: "n18",
        type: "follow_approved_summary",
        unread: false,
        timestamp: "Yesterday, 08:15",
        group: "Yesterday",
        journeyTitle: "Rebuilding a 1962 Vespa",
        people: [sora, idris, ines, kavi],
        totalCount: 7,
    },
    {
        id: "n9",
        type: "post_comment",
        unread: false,
        timestamp: "Tue",
        group: "This Week",
        from: theo,
        postTitle: "What I learned re-reading my old journals",
        comment:
            "The line about your handwriting changing with the season — I had to stop and sit with that.",
    },
    {
        id: "n10",
        type: "journey_entry",
        unread: false,
        timestamp: "Mon",
        group: "This Week",
        from: noor,
        journeyTitle: "A Year Without New Books",
        entryTitle: "Month 6 — Re-reading Berger",
        entryExcerpt:
            "I thought I'd remember more. Instead it felt like meeting a friend who had quietly changed.",
        cover: BOOKS,
    },
    {
        id: "n19",
        type: "follow_removed",
        unread: false,
        timestamp: "Mon",
        group: "This Week",
        from: idris,
        journeyTitle: "Letters from Lagos, unsent",
        change: { from: "public", to: "private", access: "removed" },
    },
    {
        id: "n11",
        type: "post_likes",
        unread: false,
        timestamp: "Sun",
        group: "This Week",
        postTitle: "Three questions I ask at the end of every journey",
        people: [maya, idris, kavi],
        totalCount: 11,
    },
    {
        id: "n20",
        type: "journal_access_changed",
        unread: false,
        timestamp: "Sun",
        group: "This Week",
        from: eli,
        journeyTitle: "Notes from the second week of quiet",
        change: { from: "public", to: "subscribed", access: "lost" },
    },
    {
        id: "n12",
        type: "mention",
        unread: false,
        timestamp: "May 14",
        group: "Earlier",
        from: theo,
        where: "in the journey “Walking the Camino, slowly”",
        excerpt:
            "…borrowing the framing @you used — that arriving is also a form of leaving.",
    },
    {
        id: "n21",
        type: "journal_deleted",
        unread: false,
        timestamp: "May 12",
        group: "Earlier",
        from: theo,
        journeyTitle: "Walking the Camino, slowly",
        category: "Travel",
        cover: VESPA,
    },
    {
        id: "n13",
        type: "connection_accepted",
        unread: false,
        timestamp: "May 11",
        group: "Earlier",
        from: ines,
    },
    {
        id: "n22",
        type: "journal_access_changed",
        unread: false,
        timestamp: "May 9",
        group: "Earlier",
        from: eli,
        journeyTitle: "Notes from the second week of quiet",
        change: { from: "subscribed", to: "public", access: "regained" },
    },
];

export const filterCounts = (items) => ({
    all: items.length,
    unread: items.filter((n) => n.unread).length,
    connections: items.filter((n) => ["connection_request", "connection_accepted"].includes(n.type)).length,
    journals: items.filter((n) => JOURNAL_TYPES.includes(n.type)).length,
    posts: items.filter((n) => ["post_likes", "post_comment"].includes(n.type)).length,
    comments: items.filter((n) => ["post_comment", "comment_reply", "journal_comment"].includes(n.type)).length,
    mentions: items.filter((n) => n.type === "mention").length,
});

export const sidebarData = {
    connectionsThisWeek: [maya, idris, sora, eli, noor],
    newJourneyFollowers: 12,
    unreadMessages: 3,
    mostActiveJourney: { title: "Learning to Sail the Hebrides", activity: "8 new responses this week" },
    recentMentions: [{ from: ines, where: "Theo's journey" }, { from: theo, where: "Walking the Camino, slowly" }],
};
