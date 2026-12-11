import { Bookmark, Heart } from "lucide-react";
import TabBar from "../common/TabBar";

const TABS = [
    { value: "following", label: "Following", Icon: Heart },
    { value: "bookmarks", label: "Bookmarks", Icon: Bookmark },
];

// Following <-> Bookmarks
const LibraryViewTabs = ({ view, onChange }) => {
    return (
        <div className="mb-8 flex border-y border-black/8 py-4">
            <TabBar options={TABS} value={view} onChange={onChange} label="Library view" className="inline-flex h-[39px]" />
        </div>
    );
}

export default LibraryViewTabs;
