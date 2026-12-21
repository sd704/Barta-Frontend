import { Save } from "lucide-react";
import DialogFooter from "../common/DialogFooter";
import Button from "../common/Button";

// Cancel + Save row at the bottom of the edit dialogs. busy: disables Save while the request runs
const DialogFormActions = ({ onCancel, label = "Save changes", busy = false }) => {
    return (
        <div className="mt-8">
            <DialogFooter onCancel={onCancel}>
                <Button type="submit" icon={Save} disabled={busy}>{busy ? "Saving…" : label}</Button>
            </DialogFooter>
        </div>
    );
}

export default DialogFormActions;
