import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { followedJourneys, bookmarkedEntries } from "../mockData/library";
import { ENTRY_TYPES, STATUS_FILTERS, typeMeta } from "../utils/journalMeta";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import JournalGrid from "../components/common/JournalGrid";
import LibraryViewTabs from "../components/library/LibraryViewTabs";
import LibraryControls from "../components/library/LibraryControls";
import LibraryEmptyState from "../components/library/LibraryEmptyState";
import BookmarkFolders from "../components/library/BookmarkFolders";
import BookmarkedEntries from "../components/library/BookmarkedEntries";

const TYPE_FILTERS = [
    { value: "all", label: "All" },
    ...ENTRY_TYPES.map((t) => ({ value: t, label: typeMeta[t].label })),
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

const Library = () => {
    // The active view lives in the URL hash: /library#following (default) or /library#bookmarks
    const { hash } = useLocation();
    const navigate = useNavigate();
    const bookmarks = hash === "#bookmarks";
    const setView = (view) => navigate({ hash: `#${view}` });
    const [query, setQuery] = useState("");
    const [jSort, setJSort] = useState("active");
    const [eSort, setESort] = useState("newest");
    const [status, setStatus] = useState("all");
    const [type, setType] = useState("all");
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
    const activeFilter = bookmarks ? type : status;
    const setActiveFilter = bookmarks ? setType : setStatus;

    const results = count === 0 ? <LibraryEmptyState bookmarks={bookmarks} filter={activeFilter} onShowAll={() => setActiveFilter("all")} />
        : bookmarks && eSort === "folders" ? <BookmarkFolders folders={folders} />
            : bookmarks ? <BookmarkedEntries items={saved} />
                : <JournalGrid journeys={followed} showAuthor />;

    return (
        <PageShell width="unit-2">
            <PageHeader title="Library" caption={`${followedJourneys.length} followed journeys · ${bookmarkedEntries.length} bookmarked entries`} />

            <LibraryViewTabs view={bookmarks ? "bookmarks" : "following"} onChange={setView} />

            <LibraryControls bookmarks={bookmarks} count={count} query={query} onQuery={setQuery}
                filters={bookmarks ? TYPE_FILTERS : STATUS_FILTERS} filter={activeFilter} onFilter={setActiveFilter}
                sorts={bookmarks ? E_SORTS : J_SORTS} sort={bookmarks ? eSort : jSort} onSort={bookmarks ? setESort : setJSort} />

            {results}
        </PageShell>
    );
}

export default Library;
