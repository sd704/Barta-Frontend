import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import IconButton from "../common/IconButton";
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
            <IconButton icon={Trash2} label="Delete Entry" variant="plain" size="sm" onClick={() => setOpen(true)} className="hover:text-danger" />

            <DeleteConfirmModal open={open} onClose={() => setOpen(false)} title="Delete this entry?" confirmLabel="Delete this entry" onConfirm={confirmDelete}>
                You are about to delete “{entry.title}”. Deleting this entry will permanently remove its content
                {commentCount > 0 && <> and {commentCount} {commentCount === 1 ? "comment" : "comments"}</>} from “{journey.title}”.
                {" "}This action cannot be undone.
            </DeleteConfirmModal>
        </>
    );
}

export default DeleteEntryDialog;
