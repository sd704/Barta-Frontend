import { useState } from "react";
import { ChartColumn } from "lucide-react";
import Modal from "../common/Modal";
import Button from "../common/Button";

// Below large the stats and AI summary (children) leave the page column, and this button opens them in a popup.
// The popup keeps them about as wide as the large screen sidebar.
// No scrollbar: it would take space on the right only, and the cards would sit off centre.
const StatsPopup = ({ title, children }) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button variant="raised" size="sm" icon={ChartColumn} onClick={() => setOpen(true)} aria-haspopup="dialog">{title}</Button>

            <Modal open={open} onClose={() => setOpen(false)} title={title} className="max-w-sm scrollbar-none">
                <div className="mx-auto flex max-w-sm flex-col gap-4">{children}</div>
            </Modal>
        </>
    );
}

export default StatsPopup;
