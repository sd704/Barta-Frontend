import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CloudOff } from "lucide-react";
import { useGetLibraryJournalsQuery, useGetLibraryBookmarksQuery } from "../redux/api/libraryApi";
import { apiErrorMessage } from "../utils/apiError";
import { ENTRY_TYPES, STATUS_FILTERS, typeMeta } from "../utils/journalMeta";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import JournalGrid from "../components/common/JournalGrid";
import EmptyState from "../components/common/EmptyState";
import ListLoader from "../components/common/ListLoader";
import FetchOverlay from "../components/common/FetchOverlay";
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

// Status and type filters run on the API. Search and sort run on the first 50 results the API sends.
const NONE = []; // stable empty list, so the memos above don't rerun on every render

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

    // Unfiltered queries give the header counts, and are the list when no filter is set (same cache entry)
    const allJournals = useGetLibraryJournalsQuery({});
    const allBookmarks = useGetLibraryBookmarksQuery({});
    const statusJournals = useGetLibraryJournalsQuery({ status }, { skip: bookmarks || status === "all" });
    const typeBookmarks = useGetLibraryBookmarksQuery({ type }, { skip: !bookmarks || type === "all" });

    const journalsQuery = status === "all" ? allJournals : statusJournals;
    const bookmarksQuery = type === "all" ? allBookmarks : typeBookmarks;
    const listQuery = bookmarks ? bookmarksQuery : journalsQuery;

    const fetchedJourneys = journalsQuery.data?.journeys ?? NONE;
    const fetchedItems = bookmarksQuery.data?.items ?? NONE;

    // Search and sort on the loaded list
    const followed = useMemo(() => fetchedJourneys
        .filter((j) => `${j.title} ${j.description} ${j.category}`.toLowerCase().includes(search))
        .sort((a, b) => jSort === "alpha" ? a.title.localeCompare(b.title) : jSort === "created" ? b.startedAt.localeCompare(a.startedAt) : b.lastUpdated.localeCompare(a.lastUpdated)),
        [fetchedJourneys, search, jSort]);

    const saved = useMemo(() => fetchedItems
        .filter(({ journey, entry }) => `${journey.title} ${entry.title} ${entry.preview} ${entry.tags.join(" ")}`.toLowerCase().includes(search))
        .sort((a, b) => eSort === "alpha" ? a.entry.title.localeCompare(b.entry.title) : eSort === "oldest" ? a.entry.date.localeCompare(b.entry.date) : b.entry.date.localeCompare(a.entry.date)),
        [fetchedItems, search, eSort]);

    // Bookmarks grouped by journey for the "folders" view
    const folders = useMemo(() => Object.values(
        saved.reduce((acc, item) => {
            (acc[item.journey.id] ??= { journey: item.journey, items: [] }).items.push(item);
            return acc;
        }, {}),
    ).sort((a, b) => a.journey.title.localeCompare(b.journey.title)), [saved]);

    // Header counts: totals of every followed journey and bookmark, not of the filtered list. Empty until both have loaded.
    const caption = allJournals.data && allBookmarks.data
        ? `${allJournals.data.total} followed journeys · ${allBookmarks.data.total} bookmarked entries`
        : null;

    const count = bookmarks ? saved.length : followed.length;
    const activeFilter = bookmarks ? type : status;
    const setActiveFilter = bookmarks ? setType : setStatus;

    let results;
    if (listQuery.isLoading) {
        results = <ListLoader />;
    } else if (listQuery.error) {
        results = <EmptyState icon={CloudOff} title="Couldn't load your library" message={apiErrorMessage(listQuery.error)} />;
    } else if (count === 0) {
        results = <LibraryEmptyState bookmarks={bookmarks} filter={activeFilter} onShowAll={() => setActiveFilter("all")} />;
    } else {
        results = (
            <FetchOverlay active={listQuery.isFetching}>
                {bookmarks && eSort === "folders" ? <BookmarkFolders folders={folders} />
                    : bookmarks ? <BookmarkedEntries items={saved} />
                        : <JournalGrid journeys={followed} showAuthor />}
            </FetchOverlay>
        );
    }

    return (
        <PageShell width="unit-2">
            <PageHeader title="Library" caption={caption} />

            <LibraryViewTabs view={bookmarks ? "bookmarks" : "following"} onChange={setView} />

            <LibraryControls bookmarks={bookmarks} count={count} query={query} onQuery={setQuery}
                filters={bookmarks ? TYPE_FILTERS : STATUS_FILTERS} filter={activeFilter} onFilter={setActiveFilter}
                sorts={bookmarks ? E_SORTS : J_SORTS} sort={bookmarks ? eSort : jSort} onSort={bookmarks ? setESort : setJSort} />

            {results}
        </PageShell>
    );
}

export default Library;
