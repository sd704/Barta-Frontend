import { Pencil } from "lucide-react";

// round: icon-only circle (entry page), otherwise a labelled "Edit" button (journal page)
const EditButton = ({ onClick, label = "Edit", round = false }) => {
    if (round) {
        return (
            <button type="button" onClick={onClick} aria-label={label} title={label}
                className="grid size-9 place-items-center rounded-full bg-zinc-100 border border-zinc-300 hover:border-zinc-500 transition-colors cursor-pointer">
                <Pencil className="size-4" strokeWidth={2.25} />
            </button>
        );
    }
    return (
        <button type="button" onClick={onClick}
            className="inline-flex items-center gap-2 rounded-sm bg-zinc-100 py-2 pl-2 pr-3 border border-zinc-300 hover:border-zinc-500 transition-colors">
            <Pencil className="size-4" strokeWidth={2.25} />
            <span className="text-sm font-medium">{label}</span>
        </button>
    );
}

export default EditButton;
