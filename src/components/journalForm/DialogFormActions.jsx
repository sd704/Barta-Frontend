import { Save } from "lucide-react";
import DialogFooter from "../common/DialogFooter";
import Button from "../common/Button";

// Cancel + Save row at the bottom of the edit dialogs
const DialogFormActions = ({ onCancel, label = "Save changes" }) => {
    return (
        <div className="mt-8">
            <DialogFooter onCancel={onCancel}>
                <Button type="submit" icon={Save}>{label}</Button>
            </DialogFooter>
        </div>
    );
}

export default DialogFormActions;
