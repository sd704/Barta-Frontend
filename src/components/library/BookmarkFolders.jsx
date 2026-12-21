import { useState } from "react";
import BookmarkFolderCard from "./BookmarkFolderCard";

// folders: [{ journey, items: [{ journey, entry }] }], only one folder is open at a time
const BookmarkFolders = ({ folders }) => {
    const [open, setOpen] = useState(null);
    return (
        <div className="@container">
            <div className="grid grid-cols-1 gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {folders.map(({ journey, items }, i) => (
                    <BookmarkFolderCard key={journey.id} journey={journey} items={items} index={i}
                        isOpen={open === journey.id} onToggle={() => setOpen(open === journey.id ? null : journey.id)} />
                ))}
            </div>
        </div>
    );
}

export default BookmarkFolders;
