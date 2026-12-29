import { TriangleAlert, Trash2 } from "lucide-react";
import Modal from "./Modal";
import StatusPanel from "./StatusPanel";
import Button from "./Button";

// "Delete this …?" dialog: the status panel with the red warning (children), the red confirm pill and Keep (focused)
// busy: disables the confirm pill while the delete request runs. confirmIcon: for a confirm that is not a delete (unfollow)
const DeleteConfirmModal = ({ open, onClose, title, confirmLabel, confirmIcon = Trash2, onConfirm, busy = false, children }) => {
    return (
        <Modal open={open} onClose={onClose} title={title} bare>
            <StatusPanel titleAs="h2" title={title} initial={false} className="shadow-none"
                icon={<TriangleAlert className="size-8 text-danger" strokeWidth={1.75} aria-hidden="true" />}
                message={<p className="text-danger-strong">{children}</p>}>
                <Button variant="danger" icon={confirmIcon} onClick={onConfirm} disabled={busy} full>{confirmLabel}</Button>
                <Button variant="ghost" onClick={onClose} autoFocus full>Keep</Button>
            </StatusPanel>
        </Modal>
    );
}

export default DeleteConfirmModal;
