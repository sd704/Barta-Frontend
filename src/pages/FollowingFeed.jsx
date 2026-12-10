import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Compass, Rss, Search, Tag, Users } from "lucide-react";
import JourneyCard from "../components/journeyComponents/JourneyCard";
import FeedCarousel from "../components/journeyComponents/FeedCarousel";
import { feedEntries, discoverJourneys } from "../components/journeyComponents/LibraryData";

const TABS = [
    { value: "myfeed", label: "For you", Icon: Rss },
    { value: "discover", label: "Discover", Icon: Compass },
];

const reasonIcon = { "Followed by friends": Users, "Similar tags": Tag, Public: Compass };

const FollowingFeed = () => {
    // The tab lives in the URL hash: /feed#myfeed or /feed#discover
    const { hash } = useLocation();
    const navigate = useNavigate();
    const valid = TABS.some((t) => `#${t.value}` === hash);
    const tab = valid ? hash.slice(1) : "myfeed";
    const [query, setQuery] = useState("");
    const q = query.trim().toLowerCase();

    // A bare /feed (or an unknown hash) becomes /feed#myfeed
    useEffect(() => {
        if (!valid) navigate({ hash: "#myfeed" }, { replace: true });
    }, [valid, navigate]);

    const entries = feedEntries.filter(({ journey, entry }) => `${journey.title} ${entry.title} ${entry.preview} ${entry.tags.join(" ")}`.toLowerCase().includes(q));
    const discover = discoverJourneys.filter(({ journey }) => `${journey.title} ${journey.description} ${journey.category} ${(journey.tags ?? []).join(" ")} ${journey.owner?.fullName ?? ""}`.toLowerCase().includes(q));

    return (
        <div className="h-screen w-screen overflow-y-scroll">
            <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">

                {/* Page header */}
                <motion.header className="mb-8" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">Feed</h1>
                </motion.header>

                {/* For you / Discover, Search */}
                <div className="mb-8 flex flex-col gap-4 border-y border-black/8 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="inline-flex h-[39px] items-center gap-1 self-start rounded-sm bg-zinc-100 p-1 border border-zinc-300">
                        {TABS.map(({ value, label, Icon }) => (
                            <button key={value} type="button" onClick={() => navigate({ hash: `#${value}` })} aria-pressed={tab === value}
                                className={`flex items-center gap-1.5 rounded-xs px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer ${tab === value
                                    ? "bg-white text-[#18181b] shadow-sm border border-black/8"
                                    : "border border-transparent text-[#71717a] hover:text-[#18181b]"
                                    }`}>
                                <Icon className="size-3" /> {label}
                            </button>
                        ))}
                    </div>
                    <div className="flex h-[39px] items-center gap-2 rounded-sm bg-zinc-100 px-3 border border-zinc-300 hover:border-zinc-500 focus-within:border-zinc-500 transition-colors sm:w-80">
                        <Search className="size-4 shrink-0 text-zinc-400" />
                        <input aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)}
                            placeholder={tab === "myfeed" ? "Search your feed…" : "Search journeys, tags, people…"}
                            className="w-full bg-transparent text-sm placeholder:text-zinc-400 focus:outline-none" />
                    </div>
                </div>

                {tab === "myfeed" ? (
                    // key resets the carousel to the first entry when the search changes
                    entries.length ? <FeedCarousel key={q} items={entries} /> : <Empty />
                ) : discover.length ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                        {discover.map(({ journey, reason, shared }, i) => {
                            const Icon = reasonIcon[reason];
                            return (
                                <motion.div key={journey.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}>
                                    <div className="mb-2 flex items-center justify-between gap-2 px-1">
                                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Suggested</span>
                                        <span className="flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]">
                                            <Icon className="size-3" />
                                            {reason === "Followed by friends"
                                                ? `${journey.followedBy[0]}${journey.followedBy.length > 1 ? ` +${journey.followedBy.length - 1}` : ""}`
                                                : reason === "Similar tags" ? shared.slice(0, 2).join(", ") : "Public"}
                                        </span>
                                    </div>
                                    <JourneyCard journey={journey} showAuthor />
                                </motion.div>
                            );
                        })}
                    </div>
                ) : <Empty />}
            </main>
        </div>
    );
}

const Empty = () => {
    return (
        <div className="py-24 text-center">
            <Search className="mx-auto mb-4 size-7 text-[#71717a]" />
            <h3 className="text-xl font-medium tracking-tight">Nothing matches</h3>
            <p className="mt-2 text-sm text-[#71717a]">Try another search.</p>
        </div>
    );
}

export default FollowingFeed;
