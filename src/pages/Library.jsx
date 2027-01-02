import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CloudOff } from "lucide-react";
import {
    useGetLibraryJournalsInfiniteQuery, useGetLibraryBookmarksInfiniteQuery, useGetBookmarkFoldersInfiniteQuery, useGetLibraryCountsQuery
} from "../redux/api/libraryApi";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { apiErrorMessage } from "../utils/apiError";
import { ENTRY_TYPES, STATUS_FILTERS, typeMeta } from "../utils/journalMeta";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import JournalGrid from "../components/common/JournalGrid";
import EmptyState from "../components/common/EmptyState";
import ListLoader from "../components/common/ListLoader";
import LoadMore from "../components/common/LoadMore";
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

// Filters, sort and search all run on the API, a page at a time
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
    const search = useDebouncedValue(query.trim(), 300);
    const inFolders = bookmarks && eSort === "folders";

    // Only the list on screen is asked for
    const journalList = useGetLibraryJournalsInfiniteQuery({ status, sort: jSort, search }, { skip: bookmarks });
    const entryList = useGetLibraryBookmarksInfiniteQuery({ type, sort: eSort, search }, { skip: !bookmarks || inFolders });
    const folderList = useGetBookmarkFoldersInfiniteQuery({ type, search }, { skip: !inFolders });
    const list = !bookmarks ? journalList : inFolders ? folderList : entryList;

    const items = useMemo(() => (list.data?.pages ?? []).flatMap((p) => p.items), [list.data]);
    const total = list.data?.pages[0].total ?? 0; // of the filtered list, loaded or not

    // Header counts: totals of every followed journey and bookmark, not of the filtered list. Empty until they have loaded.
    const { data: counts } = useGetLibraryCountsQuery();
    const caption = counts ? `${counts.journals} followed journeys · ${counts.bookmarks} bookmarked entries` : null;

    const activeFilter = bookmarks ? type : status;
    const setActiveFilter = bookmarks ? setType : setStatus;

    let results;
    if (list.isLoading) {
        results = <ListLoader />;
    } else if (list.error && !list.currentData) {
        results = <EmptyState icon={CloudOff} title="Couldn't load your library" message={apiErrorMessage(list.error)} />;
    } else {
        // A failed next page keeps the list, LoadMore offers the retry
        results = (
            <>
                <FetchOverlay active={list.isFetching && !list.isFetchingNextPage}>
                    {items.length === 0 ? <LibraryEmptyState bookmarks={bookmarks} filter={activeFilter} onShowAll={() => setActiveFilter("all")} />
                        : inFolders ? <BookmarkFolders folders={items} type={type} search={search} />
                            : bookmarks ? <BookmarkedEntries items={items} />
                                : <JournalGrid journeys={items} showAuthor />}
                </FetchOverlay>
                <LoadMore hasMore={list.hasNextPage} loading={list.hasNextPage && list.isFetching} failed={list.isError} onLoad={list.fetchNextPage} />
            </>
        );
    }

    return (
        <PageShell width="unit-2">
            <PageHeader title="Library" caption={caption} />

            <LibraryViewTabs view={bookmarks ? "bookmarks" : "following"} onChange={setView} />

            <LibraryControls bookmarks={bookmarks} count={total} query={query} onQuery={setQuery}
                filters={bookmarks ? TYPE_FILTERS : STATUS_FILTERS} filter={activeFilter} onFilter={setActiveFilter}
                sorts={bookmarks ? E_SORTS : J_SORTS} sort={bookmarks ? eSort : jSort} onSort={bookmarks ? setESort : setJSort} />

            {results}
        </PageShell>
    );
}

export default Library;
