import { useState } from "react";
import { CloudOff, NotebookPen, Search } from "lucide-react";
import { useMyJournals } from "../hooks/useJourney";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { useGetJournalCountsQuery } from "../redux/api/journalApi";
import { apiErrorMessage } from "../utils/apiError";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import JournalGrid from "../components/common/JournalGrid";
import EmptyState from "../components/common/EmptyState";
import ListLoader from "../components/common/ListLoader";
import LoadMore from "../components/common/LoadMore";
import FetchOverlay from "../components/common/FetchOverlay";
import CreateJournalButton from "../components/myJournals/CreateJournalButton";
import JournalControls from "../components/myJournals/JournalControls";
import MyJournalsFooter from "../components/myJournals/MyJournalsFooter";
import PinJournalDialog from "../components/myJournals/PinJournalDialog";

// sort: "updated" | "alpha" | "created" | "manual"

const MyJournals = () => {
    const [filter, setFilter] = useState("all");
    const [sort, setSort] = useState("updated");
    const [query, setQuery] = useState("");
    const [pinTarget, setPinTarget] = useState(null);
    const search = useDebouncedValue(query.trim(), 300);

    // Status filter, sort and search all run on the API, and it sends pinned journals first
    // isLoading is only true before the first list: after that the last one stays, dimmed, until the next arrives
    const list = useMyJournals({ status: filter, sort, search });
    const { journeys, isLoading } = list;
    const { data: counts } = useGetJournalCountsQuery();

    // 6 journeys · 443 entries logged · 3 currently active.
    const summary = counts ? `${counts.journals} journeys · ${counts.entries} entries logged · ${counts.active} currently active.` : null;
    const noJournals = counts ? counts.journals === 0 : filter === "all" && !search;

    return (
        <PageShell width="unit-2" footer={<MyJournalsFooter />}>
            <PageHeader title="Journal" caption={summary} action={<CreateJournalButton />} />

            <JournalControls query={query} onQuery={setQuery} filter={filter} onFilter={setFilter} sort={sort} onSort={setSort} />

            {/* A failed next page keeps the list, LoadMore offers the retry */}
            {isLoading ? <ListLoader />
                : list.error && !list.currentData
                ? <EmptyState icon={CloudOff} title="Couldn't load your journals" message={apiErrorMessage(list.error)} />
                : <>
                    <FetchOverlay active={list.isFetching && !list.isFetchingNextPage}>
                        {journeys.length > 0
                        ? <JournalGrid journeys={journeys} onPin={setPinTarget} />
                        : noJournals
                            ? <EmptyState icon={NotebookPen} title="Start your first journey"
                                message="A journey is a long-form thread of entries — building something, learning something, becoming something. Begin when you're ready." />
                            : <EmptyState icon={Search} title="Nothing matches" message="Try another search or filter." />}
                    </FetchOverlay>
                    <LoadMore hasMore={list.hasNextPage} loading={list.hasNextPage && list.isFetching} failed={list.isError} onLoad={list.fetchNextPage} />
                </>}

            <PinJournalDialog journey={pinTarget} onClose={() => setPinTarget(null)} />
        </PageShell>
    );
}

export default MyJournals
