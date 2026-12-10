import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Bookmark, BookOpen, ChevronDown, Folder, Heart, Search } from "lucide-react";
import JourneyCard from "../components/journeyComponents/JourneyCard";
import { followedJourneys, bookmarkedEntries } from "../components/journeyComponents/LibraryData";
import { ENTRY_TYPES, STATUS_FILTERS, fmtDateTime } from "../components/journeyComponents/journeyMeta";

const TABS = [
    { value: "following", label: "Following", Icon: Heart },
    { value: "bookmarks", label: "Bookmarks", Icon: Bookmark },
];

const TYPE_FILTERS = [
    { value: "all", label: "All" },
    ...ENTRY_TYPES.map((t) => ({ value: t, label: t })),
];

const J_SORTS = [
    { value: "active", label: "Last active" },
    { value: "created", label: "Created date" },
    { value: "alpha", label: "Alphabetical" },
];
const E_SORTS = [
    { value: "newest", label: "Newest first" },
    { value: "oldest", label: "Oldest first" },
    { value: "alpha", label: "Alphabetical" },
    { value: "folders", label: "By journey (folders)" },
];

const fadeUp = (i = 0) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] },
});

const JournalLibrary = () => {
    // The active view lives in the URL hash: /library#following (default) or /library#bookmarks
    const { hash } = useLocation();
    const navigate = useNavigate();
    const bookmarks = hash === "#bookmarks";
    const setBookmarks = (on) => navigate({ hash: on ? "#bookmarks" : "#following" });
    const [query, setQuery] = useState("");
    const [jSort, setJSort] = useState("active");
    const [eSort, setESort] = useState("newest");
    const [status, setStatus] = useState("all");
    const [type, setType] = useState("all");
    const [open, setOpen] = useState(null);
    const search = query.trim().toLowerCase();

    const followed = followedJourneys
        .filter((j) => status === "all" || j.status === status)
        .filter((j) => `${j.title} ${j.description} ${j.category}`.toLowerCase().includes(search))
        .sort((a, b) => jSort === "alpha" ? a.title.localeCompare(b.title) : jSort === "created" ? b.startedAt.localeCompare(a.startedAt) : b.lastUpdated.localeCompare(a.lastUpdated));

    const saved = bookmarkedEntries
        .filter(({ entry }) => type === "all" || entry.type === type)
        .filter(({ journey, entry }) => `${journey.title} ${entry.title} ${entry.preview} ${entry.tags.join(" ")}`.toLowerCase().includes(search))
        .sort((a, b) => eSort === "alpha" ? a.entry.title.localeCompare(b.entry.title) : eSort === "oldest" ? a.entry.date.localeCompare(b.entry.date) : b.entry.date.localeCompare(a.entry.date));

    // Bookmarks grouped by journey for the "folders" view
    const folders = Object.values(
        saved.reduce((acc, item) => {
            (acc[item.journey.slug] ??= { journey: item.journey, items: [] }).items.push(item);
            return acc;
        }, {}),
    ).sort((a, b) => a.journey.title.localeCompare(b.journey.title));

    const count = bookmarks ? saved.length : followed.length;
    const sortOptions = bookmarks ? E_SORTS : J_SORTS;
    const filters = bookmarks ? TYPE_FILTERS : STATUS_FILTERS;
    const activeFilter = bookmarks ? type : status;
    const setActiveFilter = bookmarks ? setType : setStatus;
    const filtered = activeFilter !== "all";

    return (
        <div className="h-screen w-screen overflow-y-scroll">
            <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">

                {/* Page header */}
                <motion.header className="mb-10 sm:mb-12" {...fadeUp()}>
                    <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Library</h1>
                    <p className="mt-2 text-sm sm:text-base text-[#71717a]">
                        {followedJourneys.length} followed journeys · {bookmarkedEntries.length} bookmarked entries
                    </p>
                </motion.header>

                {/* Following <-> Bookmarks */}
                <div className="mb-8 flex border-y border-black/8 py-4">
                    <div className="inline-flex h-[39px] items-center gap-1 rounded-sm bg-zinc-100 p-1 border border-zinc-300">
                        {TABS.map(({ value, label, Icon }) => (
                            <button key={value} type="button" onClick={() => setBookmarks(value === "bookmarks")} aria-pressed={bookmarks === (value === "bookmarks")}
                                className={`flex items-center gap-1.5 rounded-xs px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer ${bookmarks === (value === "bookmarks")
                                    ? "bg-white text-[#18181b] shadow-sm border border-black/8"
                                    : "border border-transparent text-[#71717a] hover:text-[#18181b]"
                                    }`}>
                                <Icon className="size-3" /> {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Label + count */}
                <h2 className="mb-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]" aria-live="polite">
                    {bookmarks ? "Bookmarked entries" : "Followed journeys"} <span className="ml-2 text-[#18181b]">{String(count).padStart(2, "0")}</span>
                </h2>

                {/* Search, filter, sort */}
                <div className="mb-6 grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_auto]">
                    <div className="flex h-[39px] items-center gap-2 rounded-sm bg-zinc-100 px-3 border border-zinc-300 hover:border-zinc-500 focus-within:border-zinc-500 transition-colors">
                        <Search className="size-4 shrink-0 text-zinc-400" />
                        <input aria-label="Search library" value={query} onChange={(e) => setQuery(e.target.value)}
                            placeholder={bookmarks ? "Search bookmarked entries…" : "Search followed journeys…"}
                            className="w-full bg-transparent text-sm placeholder:text-zinc-400 focus:outline-none" />
                    </div>
                    <div role="group" aria-label={bookmarks ? "Filter by entry type" : "Filter by status"} className="flex h-[39px] items-center gap-1 overflow-x-auto rounded-sm bg-zinc-100 p-1 border border-zinc-300">
                        {filters.map((f) => (
                            <button key={f.value} type="button" aria-pressed={activeFilter === f.value} onClick={() => setActiveFilter(f.value)}
                                className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase shrink-0 rounded-xs px-3 py-1.5 transition-colors cursor-pointer ${activeFilter === f.value
                                    ? "bg-white text-[#18181b] shadow-sm border border-black/8"
                                    : "border border-transparent text-[#71717a] hover:text-[#18181b]"
                                    }`}>
                                {f.label}
                            </button>
                        ))}
                    </div>
                    <div className="relative inline-flex h-[39px] items-center rounded-sm bg-zinc-100 px-3 border border-zinc-300 hover:border-zinc-500 transition-colors cursor-pointer">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Sort:</span>
                        <select aria-label="Sort" value={bookmarks ? eSort : jSort} onChange={(e) => bookmarks ? setESort(e.target.value) : setJSort(e.target.value)}
                            className="appearance-none bg-zinc-100 font-mono text-[12px] font-medium pl-3 pr-5 focus:outline-none cursor-pointer">
                            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                        <ChevronDown className="size-3.5 text-[#71717a] pointer-events-none absolute right-2.5" />
                    </div>
                </div>

                {count === 0 ? (
                    <div className="py-24 text-center">
                        <BookOpen className="mx-auto mb-5 size-8 text-[#71717a]" />
                        <h3 className="text-xl font-medium tracking-tight">{filtered ? `No ${activeFilter} ${bookmarks ? "entries" : "journeys"}` : "No matches in your library"}</h3>
                        <p className="mt-2 text-sm text-[#71717a]">
                            {filtered ? `Nothing in your library is ${bookmarks ? "of that type" : "marked with that status"} right now.` : "Try another search."}
                        </p>
                        {filtered && (
                            <button type="button" onClick={() => setActiveFilter("all")} className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#18181b] px-3 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
                                {bookmarks ? "Show all types" : "Show all statuses"}
                            </button>
                        )}
                    </div>
                ) : bookmarks && eSort === "folders" ? (

                    /* Folders: one card per journey, opens full width */
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {folders.map(({ journey, items }, i) => {
                            const isOpen = open === journey.slug;
                            return (
                                <motion.div key={journey.slug} layout {...fadeUp(i)}
                                    className={`rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] ${isOpen ? "sm:col-span-2 lg:col-span-3" : ""}`}>
                                    <button type="button" onClick={() => setOpen(isOpen ? null : journey.slug)} className="flex w-full items-center gap-4 p-4 text-left">
                                        <div className="relative size-14 shrink-0">
                                            <div className="absolute inset-0 translate-x-1.5 -translate-y-1.5 rounded-md bg-zinc-200 border border-black/8" />
                                            <img src={journey.cover} alt="" className="relative size-14 rounded-md object-cover border border-black/8" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]"><Folder className="size-3" /> {journey.category}</div>
                                            <h3 className="truncate font-medium">{journey.title}</h3>
                                            <p className="truncate text-xs text-[#71717a]">by {journey.owner?.fullName ?? "You"}</p>
                                            <p className="font-mono text-[10px] text-[#71717a]">{items.length} bookmarked {items.length === 1 ? "entry" : "entries"}</p>
                                        </div>
                                        <ChevronDown className={`size-4 shrink-0 text-[#71717a] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    <ul className="border-t border-black/8">
                                        <AnimatePresence initial={false}>
                                            {(isOpen ? items : items.slice(0, 2)).map(({ entry }) => (
                                                <motion.li key={entry.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                                                    <Link to={`/journal/${journey.slug}/entry/${entry.id}`} state={{ backTo: "/library#bookmarks" }} className="group flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-zinc-200 transition-colors">
                                                        <span className="truncate text-sm group-hover:text-[#007aff] transition-colors">{entry.title}</span>
                                                        <span className="shrink-0 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{entry.type}</span>
                                                    </Link>
                                                </motion.li>
                                            ))}
                                        </AnimatePresence>
                                        {!isOpen && items.length > 2 && <li className="px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">+{items.length - 2} more</li>}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                ) : bookmarks ? (

                    /* Bookmarked entries */
                    <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
                        {saved.map(({ journey, entry }, i) => (
                            <motion.div key={`${journey.slug}-${entry.id}`} {...fadeUp(i)}>
                                <Link to={`/journal/${journey.slug}/entry/${entry.id}`} state={{ backTo: "/library#bookmarks" }}
                                    className="group flex h-full min-w-0 flex-col overflow-hidden rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] sm:flex-row
                                        transition-[transform,box-shadow,border-color] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]
                                        hover:-translate-y-0.5 hover:border-black/14 hover:shadow-[0_2px_0_rgba(0,0,0,0.02),0_12px_28px_-12px_rgba(24,24,27,0.18)]">
                                    <div className="aspect-video overflow-hidden bg-[#efeeea] sm:aspect-auto sm:w-36 sm:shrink-0">
                                        <img src={entry.cover ?? journey.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                                    </div>
                                    <div className="min-w-0 flex-1 p-5">
                                        <div className="mb-3 flex items-center justify-between gap-3">
                                            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]">{entry.type}</span>
                                            <Bookmark className="size-3.5 shrink-0 text-[#007aff]" fill="currentColor" />
                                        </div>
                                        <h3 className="text-base font-medium leading-snug group-hover:text-[#007aff] transition-colors">{entry.title}</h3>
                                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#71717a]">{entry.preview}</p>
                                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/8 pt-3">
                                            <div className="min-w-0">
                                                <p className="truncate text-xs font-medium text-[#18181b]/80">{journey.title}</p>
                                                <p className="truncate text-xs text-[#71717a]">by {journey.owner?.fullName ?? "You"}</p>
                                                <p className="mt-1 font-mono text-[10px] text-[#71717a]">{fmtDateTime(entry.date, "short", "UTC").date} · {entry.readingTime} min read</p>
                                            </div>
                                            <ArrowUpRight className="size-4 shrink-0 text-[#71717a] group-hover:text-[#007aff] transition-colors" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                ) : (

                    /* Followed journeys */
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                        {followed.map((journey, i) => (
                            <motion.div key={journey.slug} {...fadeUp(i)}>
                                <JourneyCard journey={journey} showAuthor />
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default JournalLibrary;
