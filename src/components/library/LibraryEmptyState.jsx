import { BookOpen } from "lucide-react";
import EmptyState from "../common/EmptyState";
import Button from "../common/Button";

// filter: the active status / entry type ("all" when only the search matches nothing)
const LibraryEmptyState = ({ bookmarks, filter, onShowAll }) => {
    const filtered = filter !== "all";
    return (
        <EmptyState icon={BookOpen}
            title={filtered ? `No ${filter} ${bookmarks ? "entries" : "journeys"}` : "No matches in your library"}
            message={filtered ? `Nothing in your library is ${bookmarks ? "of that type" : "marked with that status"} right now.` : "Try another search."}
            action={filtered && (
                <Button onClick={onShowAll}>{bookmarks ? "Show all types" : "Show all statuses"}</Button>
            )} />
    );
}

export default LibraryEmptyState;
