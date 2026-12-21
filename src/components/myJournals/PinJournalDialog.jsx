import { useState } from "react";
import { Pin, PinOff } from "lucide-react";
import Modal from "../common/Modal";
import StatusPanel from "../common/StatusPanel";
import Button from "../common/Button";
import BusyOverlay from "../common/BusyOverlay";
import { useUpdateJournalMutation } from "../../redux/api/journalApi";
import { apiErrorMessage } from "../../utils/apiError";

// "Pin this journal?" / "Unpin this journal?"; journey is the card asking, null when closed
const PinJournalDialog = ({ journey, onClose }) => {
    const [updateJournal, { isLoading }] = useUpdateJournalMutation();
    const [error, setError] = useState("");
    // Holds the last journey so the panel keeps its text while it animates out
    const [shown, setShown] = useState(journey);
    if (journey && journey !== shown) {
        setShown(journey);
        setError("");
    }

    const unpin = Boolean(shown?.pinned);
    const Icon = unpin ? PinOff : Pin;
    const title = unpin ? "Unpin this journal?" : "Pin this journal?";

    const confirm = async () => {
        try {
            await updateJournal({ jid: shown.id, pinned: !unpin }).unwrap();
            onClose();
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to save."));
        }
    };

    return (
        <>
        <BusyOverlay open={isLoading} />
        <Modal open={Boolean(journey)} onClose={onClose} title={title} bare>
            <StatusPanel titleAs="h2" title={title} initial={false} className="shadow-none"
                icon={<Icon className="size-8 text-ink-2" strokeWidth={1.75} aria-hidden="true" />}
                message={unpin
                    ? <p>“{shown?.title}” will go back to its place among your other journals.</p>
                    : <p>“{shown?.title}” will stay at the top of your journals.</p>}>
                {error && <p role="alert" className="text-sm text-danger">{error}</p>}
                <Button icon={Icon} onClick={confirm} disabled={isLoading} full>{unpin ? "Unpin this journal" : "Pin this journal"}</Button>
                <Button variant="ghost" onClick={onClose} autoFocus full>Cancel</Button>
            </StatusPanel>
        </Modal>
        </>
    );
}

export default PinJournalDialog;
