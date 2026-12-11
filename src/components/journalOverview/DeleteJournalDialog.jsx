import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import { journeyDeleted } from "../../redux/journalSlice";

// Owner only: renders nothing on other people's journeys
const DeleteJournalDialog = ({ journey }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    if (journey.owner) return null;

    const confirmDelete = () => {
        navigate("/journal/deleted", { state: { kind: "journal", title: journey.title } });
        dispatch(journeyDeleted(journey.slug));
    };

    return (
        <>
            <button type="button" onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 rounded-sm bg-zinc-100 py-2 pl-2 pr-3 border border-zinc-300 text-[#71717a] hover:border-red-500 hover:text-red-600 transition-colors">
                <Trash2 className="size-4" strokeWidth={2.25} />
                <span className="text-sm font-medium">Delete</span>
            </button>

            <DeleteConfirmModal open={open} onClose={() => setOpen(false)} title="Delete this journal?" confirmLabel="Delete this journal" onConfirm={confirmDelete}>
                You are about to delete “{journey.title}”. Deleting this journal will permanently remove all
                {" "}{journey.entryCount} {journey.entryCount === 1 ? "entry" : "entries"}, every chapter, all comments and its
                {" "}{journey.followers.toLocaleString()} {journey.followers === 1 ? "follower" : "followers"}. This action cannot be undone.
            </DeleteConfirmModal>
        </>
    );
}

export default DeleteJournalDialog;
