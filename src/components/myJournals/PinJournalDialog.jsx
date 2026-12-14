import { useState } from "react";
import { useDispatch } from "react-redux";
import { Pin, PinOff } from "lucide-react";
import Modal from "../common/Modal";
import StatusPanel from "../common/StatusPanel";
import Button from "../common/Button";
import { journeySaved } from "../../redux/journalSlice";

// "Pin this journal?" / "Unpin this journal?"; journey is the card asking, null when closed
const PinJournalDialog = ({ journey, onClose }) => {
    const dispatch = useDispatch();
    // Holds the last journey so the panel keeps its text while it animates out
    const [shown, setShown] = useState(journey);
    if (journey && journey !== shown) setShown(journey);

    const unpin = Boolean(shown?.pinned);
    const Icon = unpin ? PinOff : Pin;
    const title = unpin ? "Unpin this journal?" : "Pin this journal?";

    const confirm = () => {
        dispatch(journeySaved({ ...shown, pinned: !unpin }));
        onClose();
    };

    return (
        <Modal open={Boolean(journey)} onClose={onClose} title={title} bare>
            <StatusPanel titleAs="h2" title={title} initial={false} className="shadow-none"
                icon={<Icon className="size-8 text-ink-2" strokeWidth={1.75} aria-hidden="true" />}
                message={unpin
                    ? <p>“{shown?.title}” will go back to its place among your other journals.</p>
                    : <p>“{shown?.title}” will stay at the top of your journals.</p>}>
                <Button icon={Icon} onClick={confirm} full>{unpin ? "Unpin this journal" : "Pin this journal"}</Button>
                <Button variant="ghost" onClick={onClose} autoFocus full>Cancel</Button>
            </StatusPanel>
        </Modal>
    );
}

export default PinJournalDialog;
