import { Trash2 } from "lucide-react";

// Red confirm button of delete dialogs
const DangerButton = ({ onClick, children }) => {
    return (
        <button type="button" onClick={onClick}
            className="inline-flex items-center gap-2 rounded-sm bg-red-600 py-2 pl-2 pr-3 text-sm font-medium text-white hover:bg-red-700 transition-colors">
            <Trash2 className="size-4" strokeWidth={2.25} /> {children}
        </button>
    );
}

export default DangerButton;
