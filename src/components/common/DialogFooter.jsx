import cn from "../../utils/cn";
import Button from "./Button";

// Right-aligned dialog buttons: a quiet cancel pill, then the primary action (children)
// focusCancel puts focus on cancel when the dialog opens, for destructive dialogs
const DialogFooter = ({ onCancel, cancelLabel = "Cancel", focusCancel = false, divider = true, children }) => {
    return (
        <div className={cn("flex justify-end gap-3", divider && "border-t border-divider pt-6")}>
            <Button variant="ghost" onClick={onCancel} autoFocus={focusCancel}>{cancelLabel}</Button>
            {children}
        </div>
    );
}

export default DialogFooter;
