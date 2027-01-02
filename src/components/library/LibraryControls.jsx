import SearchField from "../common/SearchField";
import Segmented from "../common/Segmented";
import SortSelect from "../common/SortSelect";

// Label + count, then search / filter / sort for the active view
const LibraryControls = ({ bookmarks, count, query, onQuery, filters, filter, onFilter, sorts, sort, onSort }) => {
    return (
        <>
            <h2 className="micro mb-3 select-none" aria-live="polite">
                {bookmarks ? "Bookmarked entries" : "Followed journeys"} <span className="ml-2 text-ink">{String(count).padStart(2, "0")}</span>
            </h2>

            {/* Search takes its own row when the column is narrow */}
            <div className="@container mb-8">
                <div className="flex flex-wrap items-center gap-3">
                    <SearchField value={query} onChange={onQuery} label="Search library" maxLength={100} className="w-full @2xl:w-auto @2xl:min-w-64 @2xl:flex-1"
                        placeholder={bookmarks ? "Search bookmarked entries…" : "Search followed journeys…"} />
                    <Segmented options={filters} value={filter} onChange={onFilter} label={bookmarks ? "Filter by entry type" : "Filter by status"} className="min-w-0" />
                    <SortSelect options={sorts} value={sort} onChange={onSort} className="max-w-full [&_select]:min-w-0" />
                </div>
            </div>
        </>
    );
}

export default LibraryControls;
