import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

const AddEntryButton = ({ slug }) => {
    return (
        <Link to={`/journal/${slug}/new-entry`} className="inline-flex items-center gap-2 rounded-sm bg-[#18181b] py-2 pl-2 pr-3 text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
            <Plus className="size-4" strokeWidth={2.25} />
            <span className="text-sm font-medium">Add Entry</span>
        </Link>
    );
}

export default AddEntryButton;
