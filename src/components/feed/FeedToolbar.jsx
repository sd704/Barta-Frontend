import Segmented from "../common/Segmented";
import SearchField from "../common/SearchField";

// For you / Discover, Search; two rows when the column is narrow
const FeedToolbar = ({ tabs, tab, onTab, query, onQuery }) => {
    return (
        <div className="@container mb-8 border-y border-divider py-4">
            <div className="flex flex-col items-start gap-3 @2xl:flex-row @2xl:items-center @2xl:justify-between">
                <Segmented options={tabs} value={tab} onChange={onTab} label="Feed" className="min-w-0" />
                <SearchField value={query} onChange={onQuery} className="w-full @2xl:w-80"
                    placeholder={tab === "myfeed" ? "Search your feed…" : "Search journeys, tags, people…"} />
            </div>
        </div>
    );
}

export default FeedToolbar;
