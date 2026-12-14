import { useMemo, useState } from "react";
import { NotebookPen, Search } from "lucide-react";
import { demoJourneys } from "../mockData/journals";
import { useEditedJournals } from "../hooks/useEditedJournal";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import JournalGrid from "../components/common/JournalGrid";
import EmptyState from "../components/common/EmptyState";
import CreateJournalButton from "../components/myJournals/CreateJournalButton";
import JournalControls from "../components/myJournals/JournalControls";
import MyJournalsFooter from "../components/myJournals/MyJournalsFooter";
import PinJournalDialog from "../components/myJournals/PinJournalDialog";

// sort: "updated" | "alpha" | "created" | "manual"

const MyJournals = () => {
    const journeys = useEditedJournals(demoJourneys);
    const [filter, setFilter] = useState("all");
    const [sort, setSort] = useState("updated");
    const [query, setQuery] = useState("");
    const [pinTarget, setPinTarget] = useState(null);

    const visible = useMemo(() => {
        let list = [...journeys];
        if (filter !== "all") list = list.filter((j) => j.status === filter);
        if (query.trim()) {
            const q = query.toLowerCase();
            list = list.filter((j) => j.title.toLowerCase().includes(q) || j.description.toLowerCase().includes(q) || j.category.toLowerCase().includes(q) || (j.tags ?? []).some((t) => t.toLowerCase().includes(q)));
        }
        list.sort((a, b) => {
            if (sort === "alpha") return a.title.localeCompare(b.title);
            if (sort === "created") return +new Date(b.startedAt) - +new Date(a.startedAt);
            if (sort === "updated") return +new Date(b.lastUpdated) - +new Date(a.lastUpdated);
            return 0;
        });
        // pinned first
        list.sort((a, b) => Number(b.pinned) - Number(a.pinned));
        return list;
    }, [journeys, filter, sort, query]);

    // 6 journeys · 443 entries logged · 3 currently active.
    const summary = `${journeys.length} journeys · ${journeys.reduce((n, j) => n + j.entryCount, 0)} entries logged · ${journeys.filter((j) => j.status === "active").length} currently active.`;

    return (
        <PageShell width="unit-2" footer={<MyJournalsFooter />}>
            <PageHeader title="Journal" caption={summary} action={<CreateJournalButton />} />

            <JournalControls query={query} onQuery={setQuery} filter={filter} onFilter={setFilter} sort={sort} onSort={setSort} />

            {visible.length > 0
                ? <JournalGrid journeys={visible} onPin={setPinTarget} />
                : journeys.length > 0
                    ? <EmptyState icon={Search} title="Nothing matches" message="Try another search or filter." />
                    : <EmptyState icon={NotebookPen} title="Start your first journey"
                        message="A journey is a long-form thread of entries — building something, learning something, becoming something. Begin when you're ready." />}

            <PinJournalDialog journey={pinTarget} onClose={() => setPinTarget(null)} />
        </PageShell>
    );
}

export default MyJournals
