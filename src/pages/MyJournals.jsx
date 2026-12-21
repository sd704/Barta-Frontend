import { useMemo, useState } from "react";
import { CloudOff, NotebookPen, Search } from "lucide-react";
import { useMyJournals } from "../hooks/useJourney";
import { apiErrorMessage } from "../utils/apiError";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import JournalGrid from "../components/common/JournalGrid";
import EmptyState from "../components/common/EmptyState";
import ListLoader from "../components/common/ListLoader";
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

    // Status filter and sort run on the API, the search box on the loaded list
    // isLoading is also true when a new filter or sort is first requested: the controls stay mounted, only the list waits
    const { journeys, isLoading, isFetching, error } = useMyJournals({ status: filter, sort });
    const { journeys: all, total } = useMyJournals({ status: "all", sort: "updated" }); // for the summary line

    const visible = useMemo(() => {
        let list = [...journeys];
        if (query.trim()) {
            const q = query.toLowerCase();
            list = list.filter((j) => j.title.toLowerCase().includes(q) || j.description.toLowerCase().includes(q) || j.category.toLowerCase().includes(q));
        }
        // pinned first
        list.sort((a, b) => Number(b.pinned) - Number(a.pinned));
        return list;
    }, [journeys, query]);

    // 6 journeys · 443 entries logged · 3 currently active.
    const summary = `${total} journeys · ${all.reduce((n, j) => n + j.entryCount, 0)} entries logged · ${all.filter((j) => j.status === "active").length} currently active.`;

    return (
        <PageShell width="unit-2" footer={<MyJournalsFooter />}>
            <PageHeader title="Journal" caption={summary} action={<CreateJournalButton />} />

            <JournalControls query={query} onQuery={setQuery} filter={filter} onFilter={setFilter} sort={sort} onSort={setSort} />

            {isLoading ? <ListLoader />
                : error
                ? <EmptyState icon={CloudOff} title="Couldn't load your journals" message={apiErrorMessage(error)} />
                : <FetchOverlay active={isFetching}>
                    {visible.length > 0
                    ? <JournalGrid journeys={visible} onPin={setPinTarget} />
                    : all.length > 0
                        ? <EmptyState icon={Search} title="Nothing matches" message="Try another search or filter." />
                        : <EmptyState icon={NotebookPen} title="Start your first journey"
                            message="A journey is a long-form thread of entries — building something, learning something, becoming something. Begin when you're ready." />}
                </FetchOverlay>}

            <PinJournalDialog journey={pinTarget} onClose={() => setPinTarget(null)} />
        </PageShell>
    );
}

export default MyJournals
