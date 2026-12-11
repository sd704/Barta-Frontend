import { TriangleAlert } from "lucide-react";
import Modal from "./Modal";
import DialogFooter from "./DialogFooter";
import DangerButton from "./DangerButton";

// "Delete this …?" dialog: red warning (children), Keep (focused) and the red confirm button
const DeleteConfirmModal = ({ open, onClose, title, confirmLabel, onConfirm, children }) => {
    return (
        <Modal open={open} onClose={onClose} title={title} className="max-w-md">
            <div className="space-y-4">
                <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-red-600">
                    <TriangleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={2.25} />
                    <span>{children}</span>
                </p>
                <DialogFooter onCancel={onClose} cancelLabel="Keep" focusCancel>
                    <DangerButton onClick={onConfirm}>{confirmLabel}</DangerButton>
                </DialogFooter>
            </div>
        </Modal>
    );
}

export default DeleteConfirmModal;
