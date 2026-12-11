import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import useComments from "../../hooks/useComments";
import { removeEntry } from "../../utils/journalEdits";
import { journeySaved } from "../../redux/journalSlice";

// Owner only: renders nothing on other people's journeys. Round, icon-only trigger.
const DeleteEntryDialog = ({ journey, entry }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const { total: commentCount } = useComments(`entry:${journey.slug}:${entry.id}`, entry.comments);
    if (journey.owner) return null;

    const confirmDelete = () => {
        const next = removeEntry(journey, entry.id);
        // Leave the page first so the deleted entry never flashes as "not found"
        navigate("/journal/deleted", { state: { kind: "entry", title: entry.title, journeyTitle: journey.title, journeySlug: journey.slug } });
        dispatch(journeySaved(next));
    };

    return (
        <>
            <button type="button" onClick={() => setOpen(true)} aria-label="Delete entry" title="Delete entry"
                className="grid size-9 place-items-center rounded-full bg-zinc-100 border border-zinc-300 text-[#71717a] hover:border-red-500 hover:text-red-600 transition-colors cursor-pointer">
                <Trash2 className="size-4" strokeWidth={2.25} />
            </button>

            <DeleteConfirmModal open={open} onClose={() => setOpen(false)} title="Delete this entry?" confirmLabel="Delete this entry" onConfirm={confirmDelete}>
                You are about to delete “{entry.title}”. Deleting this entry will permanently remove its content
                {commentCount > 0 && <> and {commentCount} {commentCount === 1 ? "comment" : "comments"}</>} from “{journey.title}”.
                {" "}This action cannot be undone.
            </DeleteConfirmModal>
        </>
    );
}

export default DeleteEntryDialog;
