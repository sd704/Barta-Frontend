import { Bookmark, Heart } from "lucide-react";
import Segmented from "../common/Segmented";

const TABS = [
    { value: "following", label: "Following", Icon: Heart },
    { value: "bookmarks", label: "Bookmarks", Icon: Bookmark },
];

// Following <-> Bookmarks
const LibraryViewTabs = ({ view, onChange }) => {
    return (
        <div className="mb-8 flex border-y border-divider py-4">
            <Segmented options={TABS} value={view} onChange={onChange} label="Library view" />
        </div>
    );
}

export default LibraryViewTabs;
