import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import LoadingDots from "./LoadingDots";
import { DUR } from "../../utils/animations";

// Freezes the screen while a save runs: blurred backdrop that swallows clicks, dots and a label on top.
// Rendered in a portal above modals (z-50) and toasts (z-60), so it also covers an open edit dialog.
// label: "Saving", "Deleting"...
const BusyOverlay = ({ open, label = "Saving" }) => {
    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div aria-busy="true" className="fixed inset-0 z-70 grid cursor-wait place-items-center bg-page/60 backdrop-blur-sm"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: DUR.state }}>
                    <LoadingDots label={label.toUpperCase()} />
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}

export default BusyOverlay;
