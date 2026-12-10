import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import cn from "../../utils/cn";

// Replacement for shadcn's Dialog: Escape / backdrop click closes, content unmounts when closed
const Modal = ({ open, onClose, title, description, className = "", children }) => {

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === "Escape") onClose(); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    return createPortal(
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50 grid place-items-center p-4">
                    <motion.div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />

                    <motion.div role="dialog" aria-modal="true" aria-label={title}
                        className={cn("relative w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-lg bg-zinc-200 border border-black/8 p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]", className)}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}>

                        <button type="button" onClick={onClose} aria-label="Close"
                            className="absolute right-4 top-4 grid size-8 place-items-center rounded-sm text-[#71717a] hover:bg-zinc-300/60 hover:text-[#18181b] transition-colors">
                            <X className="size-4" />
                        </button>

                        {(title || description) && (
                            <header className="mb-5 pr-10">
                                {title && <h2 className="text-lg font-medium tracking-tight text-[#18181b]">{title}</h2>}
                                {description && <p className="mt-1 text-sm text-[#71717a]">{description}</p>}
                            </header>
                        )}

                        {children}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}

export default Modal;
