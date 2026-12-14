import SearchField from "../common/SearchField";
import FilterPills from "../common/FilterPills";

const FILTERS = [
    { key: "all", label: "All" },
    { key: "unread", label: "Unread" },
    { key: "connections", label: "Connections" },
    { key: "journals", label: "Journals" },
    { key: "posts", label: "Posts" },
    { key: "comments", label: "Comments" },
    { key: "mentions", label: "Mentions" },
];

// Sticky toolbar: stays at the top of the scroll area while the heading scrolls away
const FilterBar = ({ filter, setFilter, counts, query, setQuery, }) => {
    const options = FILTERS.map((f) => ({ value: f.key, label: f.label, count: counts[f.key] }));

    return (
        <div className="sticky top-0 z-10 border-b border-divider bg-page/85 backdrop-blur safe-top xshort:static">
            <div className="flex flex-col gap-3 py-3">
                <SearchField value={query} placeholder="Search activity..." onChange={setQuery} />
                <FilterPills options={options} value={filter} onChange={setFilter} label="Filter notifications" className="gap-2 medium:gap-3" />
            </div>
        </div>
    );
}

export default FilterBar
