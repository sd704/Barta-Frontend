import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

const CreateJournalButton = () => {
    return (
        <Link to="/journal/new" className="shrink-0 inline-flex items-center gap-2 rounded-sm bg-[#18181B] py-2 pl-2 pr-3 text-[#f4f3f0] ring-1 ring-[#18181B] hover:bg-[#18181B]/90 transition-colors">
            <Plus className="size-4" strokeWidth={2.25} />
            <span className="text-sm font-medium">Create Journey</span>
        </Link>
    );
}

export default CreateJournalButton;
