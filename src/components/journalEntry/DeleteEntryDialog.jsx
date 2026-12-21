import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import IconButton from "../common/IconButton";
import BusyOverlay from "../common/BusyOverlay";
import { useDeleteEntryMutation } from "../../redux/api/journalApi";
import { apiErrorMessage } from "../../utils/apiError";

// Owner only: renders nothing on other people's journeys. Round, icon-only trigger.
// onError(message): the page shows it in a toast
const DeleteEntryDialog = ({ journey, entry, onError }) => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [deleteEntry, { isLoading }] = useDeleteEntryMutation();
    if (journey.owner) return null;

    const commentCount = entry.commentCount;

    const confirmDelete = async () => {
        try {
            await deleteEntry({ eid: entry.id, jid: journey.id }).unwrap();
            navigate("/journal/deleted", { state: { kind: "entry", title: entry.title, journeyTitle: journey.title, journalId: journey.id } });
        } catch (err) {
            setOpen(false);
            onError?.(apiErrorMessage(err, "Unable to delete this entry."));
        }
    };

    return (
        <>
            <BusyOverlay open={isLoading} label="Deleting" />
            <IconButton icon={Trash2} label="Delete Entry" variant="plain" size="sm" onClick={() => setOpen(true)} className="hover:text-danger" />

            <DeleteConfirmModal open={open} onClose={() => setOpen(false)} title="Delete this entry?" confirmLabel="Delete this entry" onConfirm={confirmDelete} busy={isLoading}>
                You are about to delete “{entry.title}”. Deleting this entry will permanently remove its content
                {commentCount > 0 && <> and {commentCount} {commentCount === 1 ? "comment" : "comments"}</>} from “{journey.title}”.
                {" "}This action cannot be undone.
            </DeleteConfirmModal>
        </>
    );
}

export default DeleteEntryDialog;
