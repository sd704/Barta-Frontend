// Right-aligned dialog buttons: a quiet cancel button, then the primary action (children)
// focusCancel puts focus on cancel when the dialog opens, for destructive dialogs
const DialogFooter = ({ onCancel, cancelLabel = "Cancel", focusCancel = false, divider = true, children }) => {
    return (
        <div className={`flex justify-end gap-2 ${divider ? "border-t border-black/8 pt-4" : ""}`}>
            <button type="button" onClick={onCancel} autoFocus={focusCancel}
                className="rounded-sm px-3 py-2 text-sm font-medium text-[#71717a] hover:bg-zinc-300/60 hover:text-[#18181b] transition-colors">{cancelLabel}</button>
            {children}
        </div>
    );
}

export default DialogFooter;
