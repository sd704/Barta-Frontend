import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import IconButton from "../common/IconButton";
import BusyOverlay from "../common/BusyOverlay";
import { useDeleteJournalMutation } from "../../redux/api/journalApi";
import { apiErrorMessage } from "../../utils/apiError";

// Owner only: renders nothing on other people's journeys
// onError(message): the page shows it in a toast
const DeleteJournalDialog = ({ journey, onError }) => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [deleteJournal, { isLoading }] = useDeleteJournalMutation();
    if (journey.owner) return null;

    const confirmDelete = async () => {
        try {
            await deleteJournal(journey.id).unwrap();
            navigate("/journal/deleted", { state: { kind: "journal", title: journey.title } });
        } catch (err) {
            setOpen(false);
            onError?.(apiErrorMessage(err, "Unable to delete this journal."));
        }
    };

    return (
        <>
            <BusyOverlay open={isLoading} label="Deleting" />
            <IconButton icon={Trash2} label="Delete Journal" variant="plain" size="lg" onClick={() => setOpen(true)} className="hover:text-danger" />

            <DeleteConfirmModal open={open} onClose={() => setOpen(false)} title="Delete this journal?" confirmLabel="Delete this journal" onConfirm={confirmDelete} busy={isLoading}>
                You are about to delete “{journey.title}”. Deleting this journal will permanently remove all
                {" "}{journey.entryCount} {journey.entryCount === 1 ? "entry" : "entries"}, every chapter, all comments and its
                {" "}{journey.followers.toLocaleString()} {journey.followers === 1 ? "follower" : "followers"}. This action cannot be undone.
            </DeleteConfirmModal>
        </>
    );
}

export default DeleteJournalDialog;
