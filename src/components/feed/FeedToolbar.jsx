import TabBar from "../common/TabBar";
import SearchInput from "../common/SearchInput";

// For you / Discover, Search
const FeedToolbar = ({ tabs, tab, onTab, query, onQuery }) => {
    return (
        <div className="mb-8 flex flex-col gap-4 border-y border-black/8 py-4 sm:flex-row sm:items-center sm:justify-between">
            <TabBar options={tabs} value={tab} onChange={onTab} label="Feed view" className="inline-flex h-[39px] self-start" />
            <SearchInput value={query} onChange={onQuery} className="sm:w-80"
                placeholder={tab === "myfeed" ? "Search your feed…" : "Search journeys, tags, people…"} />
        </div>
    );
}

export default FeedToolbar;
