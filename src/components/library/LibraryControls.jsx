import SearchInput from "../common/SearchInput";
import TabBar from "../common/TabBar";
import SortSelect from "../common/SortSelect";

// Label + count, then search / filter / sort for the active view
const LibraryControls = ({ bookmarks, count, query, onQuery, filters, filter, onFilter, sorts, sort, onSort }) => {
    return (
        <>
            <h2 className="mb-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]" aria-live="polite">
                {bookmarks ? "Bookmarked entries" : "Followed journeys"} <span className="ml-2 text-[#18181b]">{String(count).padStart(2, "0")}</span>
            </h2>

            <div className="mb-6 grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_auto]">
                <SearchInput value={query} onChange={onQuery} label="Search library"
                    placeholder={bookmarks ? "Search bookmarked entries…" : "Search followed journeys…"} />
                <TabBar options={filters} value={filter} onChange={onFilter} label={bookmarks ? "Filter by entry type" : "Filter by status"}
                    className="flex h-[39px] overflow-x-auto" />
                <SortSelect options={sorts} value={sort} onChange={onSort} />
            </div>
        </>
    );
}

export default LibraryControls;
