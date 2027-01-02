import { useState } from "react";
import BookmarkFolderCard from "./BookmarkFolderCard";

// folders: [{ journey, count, items: [{ journey, entry }], nextCursor }], only one folder is open at a time
// type, search: the filters of the list, a folder loads the rest of its bookmarks with them
const BookmarkFolders = ({ folders, type, search }) => {
    const [open, setOpen] = useState(null);
    return (
        <div className="@container">
            <div className="grid grid-cols-1 gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {folders.map((folder, i) => (
                    <BookmarkFolderCard key={folder.journey.id} folder={folder} type={type} search={search} index={i}
                        isOpen={open === folder.journey.id} onToggle={() => setOpen(open === folder.journey.id ? null : folder.journey.id)} />
                ))}
            </div>
        </div>
    );
}

export default BookmarkFolders;
