import SearchInput from "../common/SearchInput";
import TabBar from "../common/TabBar";
import SortSelect from "../common/SortSelect";
import { STATUS_FILTERS } from "../../utils/journalMeta";

const SORTS = [
    { value: "updated", label: "Last updated" },
    { value: "alpha", label: "Alphabetical" },
    { value: "created", label: "Created date" },
    { value: "manual", label: "Manual order" },
];

// Search, status filter and sort for the user's own journals
const JournalControls = ({ query, onQuery, filter, onFilter, sort, onSort }) => {
    return (
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-[1fr_auto_auto] gap-3 items-center">
            <SearchInput value={query} onChange={onQuery} placeholder="Search journeys, tags, categories…" />
            <TabBar options={STATUS_FILTERS} value={filter} onChange={onFilter} label="Filter by status" className="flex h-[39px] overflow-x-auto" />
            <SortSelect options={SORTS} value={sort} onChange={onSort} />
        </div>
    );
}

export default JournalControls;
