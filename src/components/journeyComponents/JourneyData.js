const coverMusic = "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=1280&h=720&fit=crop&q=80"
const coverKanji = "https://images.unsplash.com/photo-1505940545481-2cac7ae15782?w=1280&h=720&fit=crop&q=80"
const coverPorsche = "https://images.unsplash.com/photo-1611651186486-415f04eb78e4?w=1280&h=720&fit=crop&q=80"
const coverBook = "https://images.unsplash.com/photo-1473186505569-9c61870c11f9?w=1280&h=720&fit=crop&q=80"
const coverFitness = "https://images.unsplash.com/photo-1562771242-a02d9090c90c?w=1280&h=720&fit=crop&q=80"
const coverReact = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1280&h=720&fit=crop&q=80"

export const author = { fullName: "John Doe", handle: "johndoe", initials: "JD" };

// ---------------- Music platform entries ----------------

const musicEntries = [
    {
        id: "m-01",
        chapterId: "c1",
        type: "journal",
        title: "First sketch — what would this even be?",
        preview: "Spent the morning at a cafe drawing boxes and arrows. A platform for independent jazz, where the algorithm respects taste.",
        body: `## The shape of an idea

Started this morning with nothing but a notebook and a flat white. The question I kept circling: *what would a music platform look like if it was built for the listener who actually cares?*

Not for the algorithm. Not for ad inventory. For the person who spent three hours last Tuesday searching for the perfect Sunday morning record.

## What I sketched

- A discovery layer that weights *taste*, not popularity
- Curation circles — small groups whose early signals matter
- No infinite scroll. Sessions, not feeds.

The whole thing is still a hand wave. But I can see the silhouette of it now.`,
        date: "2024-01-08T09:14:00Z",
        readingTime: 2,
        mood: "Curious",
        tags: ["origin", "sketching"],
        visibility: "public",
        likes: 42,
        comments: [],
    },
    {
        id: "m-02",
        chapterId: "c1",
        type: "decision",
        title: "Switching to Canvas for the sequencer grid",
        preview:
            "SVG just isn't cutting it on older hardware. Moving the entire sequencer UI to a 2D Canvas context.",
        body: `## Why

SVG was beautiful in development. Every note was a real DOM element, every interaction was free. But on a 2019 MacBook Air with a 200-bar arrangement, the page hitched every time you scrubbed the playhead.

## The decision

Moving the entire piano-roll surface to a 2D Canvas. I lose accessibility tree, I lose CSS, I lose the comfortable React mental model.

> Precision is the only thing that separates a tool from a toy.

I gain 60fps on a five-year-old laptop. That trade is not close.`,
        date: "2024-02-19T14:02:00Z",
        readingTime: 3,
        mood: "Decisive",
        tags: ["Architecture", "Performance"],
        visibility: "public",
        likes: 88,
        comments: [],
    },
    {
        id: "m-03",
        chapterId: "c2",
        type: "milestone",
        title: "First successful audio handshake",
        preview:
            "Got the Web Audio API talking to the worker thread without dropping frames. Latency dropped from 45ms to 8ms.",
        body: `## A small, real victory

After three weeks of fighting with \`AudioWorkletNode\` and message ports, the scheduler finally locked in.

\`\`\`ts
function scheduler() {
  while (nextNoteTime < ctx.currentTime + lookAhead) {
    scheduleNote(current16th, nextNoteTime)
    nextNote()
  }
}
\`\`\`

8ms. On a budget Chromebook. I almost cried into my keyboard.`,
        date: "2024-04-03T11:30:00Z",
        readingTime: 4,
        mood: "Elated",
        tags: ["Milestone", "Audio"],
        visibility: "public",
        cover: coverMusic,
        likes: 214,
        comments: [
            {
                id: "c-01",
                author: "Marcus V.",
                initials: "MV",
                timeAgo: "2h ago",
                body: "Have you tried moving the scheduler entirely into an AudioWorklet? Avoids main-thread jitter completely.",
                replies: [
                    {
                        id: "c-01-r1",
                        author: author.fullName,
                        initials: author.initials,
                        timeAgo: "1h ago",
                        body: "Next on the roadmap. Currently sorting out cross-browser WASM support first.",
                    },
                ],
            },
            {
                id: "c-02",
                author: "Elena Thorne",
                initials: "ET",
                timeAgo: "5h ago",
                body: "This whole journey has been such a clean read. The way you frame engineering decisions is rare.",
            },
        ],
    },
    {
        id: "m-04",
        chapterId: "c2",
        type: "failure",
        title: "The migration that ate a weekend",
        preview: "Tried to move from SQLite to Postgres on a Friday night. Saturday and Sunday were a mess.",
        body: `## What went wrong

Underestimated the foreign-key surface area. Underestimated how many of my dev fixtures relied on \`AUTOINCREMENT\` semantics. Underestimated the size of the artist-followers join table.

By Sunday at 11pm I had reverted everything and ordered pizza.

## What I learned

- Migrations need a written rollback plan before they start
- "It's just SQL" is a lie I keep telling myself
- Pizza is non-negotiable`,
        date: "2024-05-12T22:11:00Z",
        readingTime: 3,
        mood: "Humbled",
        tags: ["Postmortem"],
        visibility: "friends",
        likes: 67,
        comments: [],
    },
    {
        id: "m-05",
        chapterId: "c2",
        type: "lesson",
        title: "Latency is a design problem, not a code problem",
        preview: "Three months of micro-optimizations did less than one good UI affordance. The pre-roll loader changed everything.",
        body: `## The realization

I had been chasing milliseconds in the audio stack. Real users didn't notice 8ms vs 12ms — they noticed the *2 seconds* before the first sound played.

The fix was not technical. It was a 200-line component: a pre-roll loader that buffered the first beat *during* the spacebar press, before \`play()\` was ever called. Perception of instantaneous response.

## The lesson

Performance work without a user model is just craft for craft's sake. I needed to be specific about *whose time* I was saving.`,
        date: "2024-07-01T08:45:00Z",
        readingTime: 3,
        mood: "Reflective",
        tags: ["Design", "Lesson"],
        visibility: "public",
        likes: 156,
        comments: [],
    },
    {
        id: "m-06",
        chapterId: "c3",
        type: "launch",
        title: "Beta to the first 100 listeners",
        preview: "Quietly opened the door this morning. By lunch, the first concurrent stream went live and the infrastructure held.",
        body: `## We're live

Sent invite codes to the first 100 listeners at 7am. By 11:30 the first live stream — a 23-minute set from a Brooklyn quintet — had 48 concurrent listeners.

Nothing fell over. The CPU graphs barely twitched. Every assumption from the last 287 days got tested at once, and most of them held.

> Today felt like opening a door I built myself, and watching people walk through it.

## What's next

- Onboarding flow for the first 1,000
- Curation circles v0
- A real conversation with the artists about payouts`,
        date: "2024-10-22T18:00:00Z",
        readingTime: 5,
        mood: "Elated",
        tags: ["Launch", "Beta"],
        visibility: "public",
        cover: coverMusic,
        likes: 412,
        comments: [
            {
                id: "c-03",
                author: "Priya Sundar",
                initials: "PS",
                timeAgo: "1d ago",
                body: "Congratulations. Followed this from entry one — well earned.",
            },
        ],
    },
];

const musicJourney = {
    slug: "music-platform",
    title: "Building a music platform",
    description: "Designing and building a discovery-first listening platform for independent jazz. From the first sketch to a functional beta.",
    category: "Product",
    status: "active",
    visibility: "public",
    pinned: true,
    cover: coverMusic,
    startedAt: "2024-01-08",
    durationDays: 287,
    progress: 68,
    followers: 1284,
    entryCount: 84,
    milestoneCount: 17,
    lastUpdated: "2024-10-22",
    aiSummary: "Over 287 days, John has moved a music platform from a single notebook sketch to a working beta with 100 listeners. The arc tracks a deliberate shift in attention — from infrastructure and audio plumbing in the early chapters, to user perception and product polish in the later ones.",
    chapters: [
        { id: "c1", number: "01", title: "Planning", entries: ["m-01", "m-02"] },
        { id: "c2", number: "02", title: "Building MVP", entries: ["m-03", "m-04", "m-05"] },
        { id: "c3", number: "03", title: "First listeners", entries: ["m-06"] },
    ],
    entries: musicEntries,
};

// ---------------- Other (lighter) journeys ----------------

const simpleEntry = (id, type, title, preview, date, chapterId, extras = {},) => ({
    id,
    type,
    title,
    preview,
    body: `## ${title}\n\n${preview}\n\nMore of the story to come — this is a seeded entry for the demo.`,
    date,
    readingTime: 2,
    mood: "Focused",
    tags: [],
    visibility: "public",
    chapterId,
    likes: 12,
    comments: [],
    ...extras,
});

const kanjiJourney = {
    slug: "learning-kanji",
    title: "Learning Kanji",
    description: "Daily log of 2,136 Jōyō kanji study and stroke order practice.",
    category: "Language",
    status: "active",
    visibility: "public",
    pinned: true,
    cover: coverKanji,
    startedAt: "2024-06-01",
    durationDays: 142,
    progress: 45,
    followers: 312,
    entryCount: 90,
    milestoneCount: 4,
    lastUpdated: "2024-10-20",
    aiSummary: "A steady, almost meditative practice. John has been showing up nearly every day for 142 days, working through the Jōyō list in small, deliberate sets.",
    chapters: [
        { id: "k1", number: "01", title: "First 300", entries: ["k-01", "k-02"] },
        { id: "k2", number: "02", title: "Radicals as scaffolding", entries: ["k-03"] },
    ],
    entries: [
        simpleEntry("k-01", "journal", "Day one — the radical 水", "Started with water. Six strokes, two pronunciations, and suddenly everything looked like rain.", "2024-06-01T07:00:00Z", "k1"),
        simpleEntry("k-02", "milestone", "First 100 kanji", "Took 32 days. Surprisingly more about pattern recognition than memorization.", "2024-07-03T07:00:00Z", "k1", { type: "milestone", likes: 88 }),
        simpleEntry("k-03", "lesson", "Why radicals click on day 60", "After two months, individual characters started decomposing into their parts automatically. The trick was waiting.", "2024-08-12T07:00:00Z", "k2"),
    ],
};

const porscheJourney = {
    slug: "porsche-911",
    title: "Restoring the 911 engine",
    description: "A full mechanical restoration of a 1974 air-cooled flat six.",
    category: "Mechanical",
    status: "paused",
    visibility: "friends",
    pinned: false,
    cover: coverPorsche,
    startedAt: "2024-03-14",
    durationDays: 84,
    progress: 22,
    followers: 84,
    entryCount: 18,
    milestoneCount: 3,
    lastUpdated: "2024-06-30",
    aiSummary: "An on-and-off project. Real progress in March and April; paused since June while parts are on order from Stuttgart.",
    chapters: [
        { id: "p1", number: "01", title: "Teardown", entries: ["p-01"] },
    ],
    entries: [simpleEntry("p-01", "journal", "Pulling the engine, day one", "Six hours, two friends, one engine hoist. Forty-eight bolts I had to look up.", "2024-03-14T09:00:00Z", "p1")],
};

const bookJourney = {
    slug: "writing-a-novel",
    title: "Writing a novel",
    description: "Drafting a quiet science-fiction novel — 80,000 words across one year.",
    category: "Writing",
    status: "active",
    visibility: "private",
    pinned: false,
    cover: coverBook,
    startedAt: "2024-04-02",
    durationDays: 195,
    progress: 38,
    followers: 0,
    entryCount: 47,
    milestoneCount: 2,
    lastUpdated: "2024-10-18",
    aiSummary: "Private writing journal. 47 sessions, around 30,000 words on the page.",
    chapters: [{ id: "b1", number: "01", title: "Act One", entries: ["b-01"] }],
    entries: [simpleEntry("b-01", "journal", "The first chapter, third try", "Threw out the previous opening. The new one starts in a kitchen, mid-conversation.", "2024-04-02T20:00:00Z", "b1")],
};

const fitnessJourney = {
    slug: "fitness-transformation",
    title: "Fitness transformation",
    description: "A two-year strength and conditioning project — kettlebells, climbing, and recovery.",
    category: "Health",
    status: "completed",
    visibility: "public",
    pinned: false,
    cover: coverFitness,
    startedAt: "2022-09-01",
    durationDays: 720,
    progress: 100,
    followers: 642,
    entryCount: 168,
    milestoneCount: 22,
    lastUpdated: "2024-08-30",
    aiSummary: "Completed. A patient two-year arc with consistent weekly entries and a clear endpoint.",
    chapters: [{ id: "f1", number: "01", title: "Year one", entries: ["f-01"] }],
    entries: [simpleEntry("f-01", "milestone", "First unbroken pull-up", "Two years of negatives finally added up to a single clean rep.", "2023-01-12T07:00:00Z", "f1", { type: "milestone" })],
};

const reactJourney = {
    slug: "learning-react",
    title: "Learning React, properly",
    description: "Going back to fundamentals — hooks, suspense, server components.",
    category: "Engineering",
    status: "archived",
    visibility: "public",
    pinned: false,
    cover: coverReact,
    startedAt: "2023-06-01",
    durationDays: 120,
    progress: 100,
    followers: 198,
    entryCount: 36,
    milestoneCount: 6,
    lastUpdated: "2023-10-04",
    aiSummary: "Archived. A focused 4-month sprint through React 18 and 19 patterns.",
    chapters: [{ id: "r1", number: "01", title: "Hooks deep dive", entries: ["r-01"] }],
    entries: [simpleEntry("r-01", "lesson", "useEffect is a lifecycle escape hatch", "Most of my useEffect calls in 2022 should have been event handlers. Took me a year to admit it.", "2023-06-20T10:00:00Z", "r1")],
};

// Journeys owned by the signed-in user (no `owner` field = mine)
export const demoJourneys = [musicJourney, kanjiJourney, porscheJourney, bookJourney, fitnessJourney, reactJourney];

// ---------------- Community journeys (other people) ----------------

// chapters: [{ title, entries: [[id, type, title, preview, date], ...] }]
const community = (slug, title, description, category, cover, owner, tags, followedBy, visibility, lastUpdated, chapters, extra = {}) => {
    const all = chapters.flatMap((c, i) => c.entries.map((e) => ({ e, chapterId: `${slug}-c${i + 1}` })));
    return {
        slug, title, description, category, cover, owner, tags, followedBy, visibility, lastUpdated,
        status: "active", pinned: false, startedAt: "2024-01-15", durationDays: 180, progress: 45,
        followers: 120 + title.length * 7,
        entryCount: all.length,
        milestoneCount: all.filter(({ e }) => e[1] === "milestone").length,
        aiSummary: `${owner.fullName} has been documenting ${title.toLowerCase()} with steady, honest entries.`,
        chapters: chapters.map((c, i) => ({ id: `${slug}-c${i + 1}`, number: String(i + 1).padStart(2, "0"), title: c.title, entries: c.entries.map((e) => e[0]) })),
        entries: all.map(({ e: [id, type, t, preview, date], chapterId }) => simpleEntry(id, type, t, preview, date, chapterId, { tags: tags.slice(0, 2), visibility })),
        ...extra,
    };
};

const MO = { fullName: "Mira Okafor", initials: "MO" };
const KW = { fullName: "Ken Watanabe", initials: "KW" };
const LP = { fullName: "Leo Park", initials: "LP" };
const AC = { fullName: "Aria Chen", initials: "AC" };
const DR = { fullName: "Dev Raman", initials: "DR" };
const NL = { fullName: "Nora Lindqvist", initials: "NL" };
const SO = { fullName: "Sam Ortiz", initials: "SO" };
const PN = { fullName: "Priya Nair", initials: "PN" };
const TH = { fullName: "Tomas Hale", initials: "TH" };

export const communityJourneys = [
    community("indie-synth", "Designing a pocket synth", "From breadboard to a 4-voice handheld synthesizer.", "Hardware", coverMusic, MO, ["Audio", "Hardware", "Design"], ["Aria Chen"], "public", "2024-10-12", [
        {
            title: "Breadboard", entries: [
                ["s-01", "journal", "Ordering too many parts", "Three oscillators, one very patient partner.", "2024-09-02T09:00:00Z"],
                ["s-02", "milestone", "First sound out of the DAC", "A sawtooth, ugly and perfect.", "2024-09-20T09:00:00Z"],
            ]
        },
        { title: "Enclosure", entries: [["s-03", "decision", "Aluminium over plastic", "It costs more, but it feels like an instrument.", "2024-10-12T10:00:00Z"]] },
    ]),
    community("japanese-n3", "Road to JLPT N3", "Grammar, listening and 2,000 kanji in one year.", "Learning", coverKanji, KW, ["Kanji", "Language"], ["Leo Park", "Aria Chen"], "friends", "2024-10-10", [
        {
            title: "Listening", entries: [
                ["j-01", "lesson", "Shadowing changed my listening", "Repeating podcasts out loud, three weeks in.", "2024-09-28T08:00:00Z"],
                ["j-02", "milestone", "Watched a drama without subtitles", "Understood maybe 60%. Cried anyway.", "2024-10-10T08:00:00Z"],
            ]
        },
    ]),
    community("marathon-sub4", "Sub-4 marathon", "A beginner's 20-week plan, logged honestly.", "Health", coverFitness, AC, ["Fitness", "Running"], ["Mira Okafor"], "public", "2024-10-09", [
        {
            title: "Base building", entries: [
                ["r2-01", "journal", "Week one: everything hurts", "Bought proper shoes. Should have done that first.", "2024-09-01T06:30:00Z"],
                ["r2-02", "failure", "Hit the wall at km 28", "Fueling matters more than I thought.", "2024-10-05T06:30:00Z"],
                ["r2-03", "lesson", "Easy runs should feel easy", "Slowing down made me faster.", "2024-10-09T06:30:00Z"],
            ]
        },
    ], { status: "completed" }),
    community("first-saas", "Bootstrapping a tiny SaaS", "Shipping an invoicing tool for freelancers, in public.", "Startup", coverReact, DR, ["Launch", "Architecture"], [], "public", "2024-10-07", [
        {
            title: "Shipping", entries: [
                ["sa-01", "decision", "Postgres and nothing else", "Boring stack, fast weekends.", "2024-09-15T12:00:00Z"],
                ["sa-02", "launch", "Launched on a Tuesday", "Twelve signups and one very kind email.", "2024-10-07T12:00:00Z"],
            ]
        },
    ], { status: "paused" }),
    community("vintage-bmw", "Rebuilding a 1988 E30", "A slow, careful restomod in a one-car garage.", "Craft", coverPorsche, LP, ["Restoration", "Cars"], [], "public", "2024-09-20", [
        { title: "Teardown", entries: [["e-01", "decision", "Keeping the original engine", "Character over horsepower.", "2024-09-20T17:00:00Z"]] },
    ]),
    // Paid: $5 one-time to subscribe
    community("modular-masterclass", "Modular synthesis, patch by patch", "Every patch I build for a year, with diagrams and audio.", "Audio", coverMusic, NL, ["Audio", "Design"], [], "subscribed", "2024-10-11", [
        {
            title: "Foundations", entries: [
                ["mm-01", "lesson", "Voltage is just a number", "Why thinking in volts unlocks everything.", "2024-07-01T09:00:00Z"],
                ["mm-02", "journal", "The first self-patching drone", "Two LFOs modulating each other.", "2024-07-15T09:00:00Z"],
                ["mm-03", "milestone", "First generative piece", "Ran for 6 hours without repeating.", "2024-08-01T09:00:00Z"],
                ["mm-04", "lesson", "Attenuators are underrated", "Small numbers, big feelings.", "2024-08-20T09:00:00Z"],
                ["mm-05", "decision", "Selling the sequencer", "Constraints over options.", "2024-09-02T09:00:00Z"],
            ]
        },
        {
            title: "Performance", entries: [
                ["mm-06", "launch", "First live set", "Forty people, one broken cable.", "2024-09-30T20:00:00Z"],
                ["mm-07", "failure", "Clock drift on stage", "Always bring a backup clock.", "2024-10-11T20:00:00Z"],
            ]
        },
    ]),
    community("founder-letters", "Founder letters: year one", "Monthly, unfiltered letters from building a hardware startup.", "Startup", coverReact, TH, ["Launch", "Hardware"], [], "subscribed", "2024-10-08", [
        {
            title: "Q1", entries: [
                ["fl-01", "journal", "Letter 01 — why hardware", "Everyone told me not to.", "2024-01-31T09:00:00Z"],
                ["fl-02", "decision", "Letter 02 — the first hire", "Hiring for taste.", "2024-02-28T09:00:00Z"],
                ["fl-03", "failure", "Letter 03 — the tooling disaster", "$40k and a lesson.", "2024-03-31T09:00:00Z"],
                ["fl-04", "lesson", "Letter 04 — cash is oxygen", "Runway math, honestly.", "2024-04-30T09:00:00Z"],
            ]
        },
        { title: "Q2", entries: [["fl-05", "milestone", "Letter 05 — first 1,000 units", "Shipped, finally.", "2024-10-08T09:00:00Z"]] },
    ]),
    // Approval-only: the author approves follow requests one by one
    community("kintsugi-studio", "Learning kintsugi", "Repairing broken ceramics with lacquer and gold.", "Craft", coverKanji, PN, ["Restoration", "Design"], ["Leo Park"], "selected", "2024-10-06", [
        {
            title: "First bowl", entries: [
                ["ks-01", "journal", "Breaking a bowl on purpose", "Harder than it sounds.", "2024-08-10T09:00:00Z"],
                ["ks-02", "lesson", "Urushi needs humidity", "A cardboard box became a drying room.", "2024-09-01T09:00:00Z"],
                ["ks-03", "milestone", "The first gold seam", "Imperfect and beautiful.", "2024-10-06T09:00:00Z"],
            ]
        },
    ]),
    community("ultra-trail", "Training for my first ultra", "A private log of 100km training, shared with close friends.", "Health", coverFitness, SO, ["Running", "Fitness"], ["Aria Chen"], "selected", "2024-10-04", [
        {
            title: "Mileage", entries: [
                ["ut-01", "journal", "Back-to-back long runs", "Saturday 30k, Sunday 20k.", "2024-09-14T07:00:00Z"],
                ["ut-02", "failure", "Rolled an ankle", "Two weeks off. Patience.", "2024-10-04T07:00:00Z"],
            ]
        },
    ]),
];

// Journal-level discussion threads, keyed by journey slug
export const journalComments = {
    "music-platform": [
        {
            id: "jc-m1", author: "Aria Chen", initials: "AC", timeAgo: "3d ago", body: "The curation-circles idea is the part I keep thinking about. Small groups whose signals actually compound.",
            replies: [{ id: "jc-m1r1", author: author.fullName, initials: author.initials, timeAgo: "2d ago", body: "Exactly — taste scales better in rooms of twenty than in feeds of millions." }],
        },
        { id: "jc-m2", author: "Leo Park", initials: "LP", timeAgo: "1d ago", body: "Following this one closely. If the Sunday-morning record test passes, I'm in." },
    ],
    "learning-kanji": [
        {
            id: "jc-k1", author: "Mira Okafor", initials: "MO", timeAgo: "5d ago", body: "The shadowing-entry convinced me to restart my own listening practice. Thank you for logging the ugly middle parts.",
            replies: [{ id: "jc-k1r1", author: "Ken Watanabe", initials: "KW", timeAgo: "4d ago", body: "The ugly middle parts are the whole journey, honestly." }],
        },
    ],
    "indie-synth": [
        { id: "jc-s1", author: "Tomas Hale", initials: "TH", timeAgo: "2d ago", body: "That first sawtooth photo is perfect. What DAC did you settle on?" },
        { id: "jc-s2", author: "Priya Nair", initials: "PN", timeAgo: "18h ago", body: "Aluminium over plastic is the right call. Instruments should feel like instruments." },
    ],
};

export const journeyBySlug = (slug) => demoJourneys.find((j) => j.slug === slug) ?? communityJourneys.find((j) => j.slug === slug)