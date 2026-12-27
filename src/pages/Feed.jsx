import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Compass, Rss, Search } from "lucide-react";
import { feedEntries, discoverJourneys } from "../mockData/library";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import ImagePreview from "../components/common/ImagePreview";
import EmptyState from "../components/common/EmptyState";
import FeedToolbar from "../components/feed/FeedToolbar";
import FeedCarousel from "../components/feed/FeedCarousel";
import DiscoverGrid from "../components/feed/DiscoverGrid";
import { STATE } from "../utils/animations";

const FEED_TABS = [
    { value: "myfeed", label: "For you", Icon: Rss },
    { value: "discover", label: "Discover", Icon: Compass },
];

const CAPTIONS = {
    myfeed: "Entries from the journeys you follow.",
    discover: "Journeys worth following, based on your taste.",
};

const Feed = () => {
    // The tab lives in the URL hash: /feed#myfeed or /feed#discover
    const { hash } = useLocation();
    const navigate = useNavigate();
    const valid = FEED_TABS.some((t) => `#${t.value}` === hash);
    const tab = valid ? hash.slice(1) : "myfeed";
    const [query, setQuery] = useState("");
    const q = query.trim().toLowerCase();

    // A bare /feed (or an unknown hash) becomes /feed#myfeed
    useEffect(() => {
        if (!valid) navigate({ hash: "#myfeed" }, { replace: true });
    }, [valid, navigate]);

    const entries = feedEntries.filter(({ journey, entry }) => `${journey.title} ${entry.title} ${entry.preview} ${entry.tags.join(" ")}`.toLowerCase().includes(q));
    const discover = discoverJourneys.filter(({ journey }) => `${journey.title} ${journey.description} ${journey.category} ${(journey.tags ?? []).join(" ")} ${journey.owner?.fullName ?? ""}`.toLowerCase().includes(q));

    const nothing = <EmptyState icon={Search} title="Nothing matches" message="Try another search." />;

    const caption = (
        <AnimatePresence mode="wait" initial={false}>
            <motion.span key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={STATE}>
                {CAPTIONS[tab]}
            </motion.span>
        </AnimatePresence>
    );

    return (
        <PageShell width="unit-2" lane footer={<ImagePreview />}>
            <PageHeader title="Feed" caption={caption} />

            <FeedToolbar tabs={FEED_TABS} tab={tab} onTab={(value) => navigate({ hash: `#${value}` })} query={query} onQuery={setQuery} />

            {tab === "myfeed"
                // key resets the carousel to the first entry when the search changes
                ? entries.length ? <FeedCarousel key={q} items={entries} /> : nothing
                : discover.length ? <DiscoverGrid items={discover} /> : nothing}
        </PageShell>
    );
}

export default Feed;
