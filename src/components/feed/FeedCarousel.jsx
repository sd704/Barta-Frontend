import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import FeedArticle from "./FeedArticle";
import IconButton from "../common/IconButton";
import useImagePreview from "../../hooks/useImagePreview";
import { DUR, EASE_OUT } from "../../utils/animations";
import cn from "../../utils/cn";

const slide = {
    enter: (dir) => ({ opacity: 0, x: dir * 48 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir * -48 }),
};

// Replacement for the Embla carousel: one entry at a time, arrow keys / buttons / touch swipe
const FeedCarousel = ({ items }) => {
    const [[index, dir], setPage] = useState([0, 0]);
    const rootRef = useRef(null);
    const touch = useRef(null);
    const previewing = Boolean(useImagePreview().image); // arrow keys and swipes must not flip the entry behind the image

    const go = (step) => {
        const next = index + step;
        if (next < 0 || next >= items.length) return;
        setPage([next, step]);
        // Bring the top of the new entry back into view
        if (rootRef.current && rootRef.current.getBoundingClientRect().top < 0)
            rootRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    useEffect(() => {
        const onKey = (e) => {
            if (previewing || e.target.closest?.("input, textarea, select, [contenteditable]")) return;
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    // Shift + scroll (a horizontal wheel / trackpad swipe) flips entries, plain scroll stays vertical.
    // One gesture = one step: wheel inertia keeps firing events, so they are ignored until a short pause.
    const lastWheel = useRef(0);
    useEffect(() => {
        const onWheel = (e) => {
            if (previewing || e.ctrlKey || e.target.closest?.("input, textarea, select, pre, [contenteditable]")) return;
            const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
            if (!delta) return;
            e.preventDefault(); // no browser back / forward swipe, no sideways scroll
            const now = performance.now();
            const fresh = now - lastWheel.current > 160;
            lastWheel.current = now;
            if (fresh && Math.abs(delta) > 4) go(delta > 0 ? 1 : -1);
        };
        window.addEventListener("wheel", onWheel, { passive: false });
        return () => window.removeEventListener("wheel", onWheel);
    });

    const onTouchStart = (e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
    const onTouchEnd = (e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    };

    const { journey, entry } = items[index];

    return (
        <div className="relative">
            {/* From large up the arrows sit just outside the edges of the page content and stay vertically centred while scrolling.
                The wrapper is zero height and sticky, so the buttons need no knowledge of the sidebar. Below large they sit beside the counter. */}
            <div className="sticky top-1/2 z-40 hidden h-0 large:block">
                <NavButton side="left" onClick={() => go(-1)} disabled={index === 0} className="absolute top-0 right-full mr-4 -translate-y-1/2" />
                <NavButton side="right" onClick={() => go(1)} disabled={index === items.length - 1} className="absolute top-0 left-full ml-4 -translate-y-1/2" />
            </div>

        <div ref={rootRef} className="scroll-mt-6">
            <div className="overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div key={entry.id} custom={dir} variants={slide} initial="enter" animate="center" exit="exit"
                        transition={{ duration: DUR.enter, ease: EASE_OUT }}>
                        <FeedArticle journey={journey} entry={entry} />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Position + progress bars */}
            <div className="mt-8 border-t border-divider pt-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                    {/* Touch devices swipe; mouse / trackpad devices flip with Shift + scroll */}
                    <span className="micro flex items-center gap-2">
                        <Sparkles className="size-3 text-accent" aria-hidden="true" />
                        <span className="hidden pointer-coarse:inline">Swipe to explore</span>
                        <span className="inline-flex items-center gap-1.5 pointer-coarse:hidden">
                            <kbd className="rounded-md bg-page px-1.5 py-0.5 font-mono text-xs normal-case text-ink-2 shadow-key">Shift</kbd>
                            + scroll to explore
                        </span>
                    </span>
                    <div className="ml-auto flex items-center gap-3">
                        <NavButton side="left" onClick={() => go(-1)} disabled={index === 0} className="large:hidden" />
                        <span className="micro tabular-nums">
                            {String(index + 1).padStart(2, "0")} <span className="text-faint">/</span> {String(items.length).padStart(2, "0")}
                        </span>
                        <NavButton side="right" onClick={() => go(1)} disabled={index === items.length - 1} className="large:hidden" />
                    </div>
                </div>
                <div className="flex items-center gap-1" aria-hidden="true">
                    {items.map((item, i) => (
                        <span key={item.entry.id} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= index ? "bg-accent" : "bg-divider")} />
                    ))}
                </div>
            </div>

        </div>
        </div>
    );
}

const NavButton = ({ side, onClick, disabled, className }) => {
    const left = side === "left";
    return (
        <IconButton icon={left ? ArrowLeft : ArrowRight} label={left ? "Previous Entry" : "Next Entry"} variant="raised" size="lg"
            onClick={onClick} disabled={disabled} whileHover={disabled ? undefined : { scale: 1.06 }} iconClassName="size-4" className={className} />
    );
}

export default FeedCarousel;
