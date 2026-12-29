import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { X } from "lucide-react";
import cn from "../../utils/cn";
import { EASE_OUT, DUR } from "../../utils/animations";
import useMediaQuery, { COMPACT } from "../../hooks/useMediaQuery";
import useModalFocus, { isTopModal } from "../../hooks/useModalFocus";
import IconButton from "./IconButton";

// Escape / backdrop click closes, content unmounts when closed.
// Focus goes to the panel, or to the child with autoFocus, stays inside with Tab and returns to the opener
// On phones the panel is a bottom sheet with a grab handle (drag down to close), from medium up a centred dialog.
// bare: no panel or close button, children are the whole dialog (e.g. a StatusPanel), always centred
const Modal = ({ open, onClose, title, description, bare = false, className, children }) => {
    const sheet = useMediaQuery(COMPACT) && !bare;
    const drag = useDragControls();
    const panelRef = useModalFocus(open);

    useEffect(() => {
        if (!open) return;
        // preventDefault marks the key as used, so a popup underneath does not close on the same press
        const onKey = (e) => {
            if (e.key !== "Escape" || e.defaultPrevented || !isTopModal(panelRef.current)) return;
            e.preventDefault();
            onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose, panelRef]);

    const panelMotion = sheet
        ? {
            initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" },
            drag: "y", dragControls: drag, dragListener: false, dragConstraints: { top: 0, bottom: 0 }, dragElastic: { top: 0, bottom: 0.6 },
            onDragEnd: (_, info) => { if (info.offset.y > 120 || info.velocity.y > 600) onClose(); },
        }
        : { initial: { opacity: 0, y: 12, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 8, scale: 0.98 } };

    return createPortal(
        <AnimatePresence>
            {open && (
                <div className={cn("fixed inset-0 z-50 grid", sheet ? "items-end" : "place-items-center overflow-y-auto p-4 scrollbar-none")}>
                    <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={onClose}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: DUR.state }} />

                    {bare ? (
                        <motion.div ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
                            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
                            className={cn("relative grid w-full place-items-center outline-none", className)}
                            initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.22, ease: EASE_OUT }}>
                            {children}
                        </motion.div>
                    ) : (
                        <motion.div ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
                            className={cn("relative max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl outline-none bg-page p-8 shadow-overlay",
                                className, sheet && "max-w-none rounded-b-none p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]")} // A sheet is always the screen's width
                            transition={{ duration: sheet ? DUR.enter : 0.22, ease: EASE_OUT }} {...panelMotion}>

                            {/* Only the handle starts the drag, so the sheet's content still scrolls */}
                            {sheet && (
                                <div aria-hidden="true" onPointerDown={(e) => drag.start(e)} className="-mx-6 -mt-6 mb-2 flex cursor-grab touch-none justify-center py-3">
                                    <span className="h-1 w-10 rounded-full bg-faint" />
                                </div>
                            )}

                            <IconButton icon={X} label="Close" variant="ghost" size="sm" onClick={onClose} className={cn("absolute right-4 top-4", sheet && "top-6")} />

                            {(title || description) && (
                                <header className="mb-6 pr-12">
                                    {title && <h2 className="text-lg font-medium tracking-tight text-ink">{title}</h2>}
                                    {description && <p className="mt-1 text-sm text-muted">{description}</p>}
                                </header>
                            )}

                            {children}
                        </motion.div>
                    )}
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}

export default Modal;
