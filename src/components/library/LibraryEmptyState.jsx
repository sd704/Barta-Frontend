import { BookOpen } from "lucide-react";
import EmptyState from "../common/EmptyState";

// filter: the active status / entry type ("all" when only the search matches nothing)
const LibraryEmptyState = ({ bookmarks, filter, onShowAll }) => {
    const filtered = filter !== "all";
    return (
        <EmptyState icon={BookOpen}
            title={filtered ? `No ${filter} ${bookmarks ? "entries" : "journeys"}` : "No matches in your library"}
            message={filtered ? `Nothing in your library is ${bookmarks ? "of that type" : "marked with that status"} right now.` : "Try another search."}
            action={filtered && (
                <button type="button" onClick={onShowAll} className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#18181b] px-3 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
                    {bookmarks ? "Show all types" : "Show all statuses"}
                </button>
            )} />
    );
}

export default LibraryEmptyState;
