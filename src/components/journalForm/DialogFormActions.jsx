import { Save } from "lucide-react";
import DialogFooter from "../common/DialogFooter";

// Cancel + Save row at the bottom of the edit dialogs
const DialogFormActions = ({ onCancel, label = "Save changes" }) => {
    return (
        <DialogFooter onCancel={onCancel}>
            <button type="submit" className="inline-flex items-center gap-2 rounded-sm bg-[#18181b] py-2 pl-2 pr-3 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
                <Save className="size-4" strokeWidth={2.25} /> {label}
            </button>
        </DialogFooter>
    );
}

export default DialogFormActions;
