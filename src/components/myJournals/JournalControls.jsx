import SearchField from "../common/SearchField";
import Segmented from "../common/Segmented";
import SortSelect from "../common/SortSelect";
import { STATUS_FILTERS } from "../../utils/journalMeta";

const SORTS = [
    { value: "updated", label: "Last updated" },
    { value: "alpha", label: "Alphabetical" },
    { value: "created", label: "Created date" },
    { value: "manual", label: "Manual order" },
];

// Search, status filter and sort for the user's own journals; search takes its own row when the column is narrow
const JournalControls = ({ query, onQuery, filter, onFilter, sort, onSort }) => {
    return (
        <div className="@container mb-8">
            <div className="flex flex-wrap items-center gap-3">
                <SearchField value={query} onChange={onQuery} placeholder="Search journeys or categories…" label="Search journeys" maxLength={100} className="w-full @2xl:w-auto @2xl:min-w-64 @2xl:flex-1" />
                <Segmented options={STATUS_FILTERS} value={filter} onChange={onFilter} label="Filter by status" className="min-w-0" />
                <SortSelect options={SORTS} value={sort} onChange={onSort} className="max-w-full [&_select]:min-w-0" />
            </div>
        </div>
    );
}

export default JournalControls;
