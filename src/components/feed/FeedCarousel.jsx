import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import FeedArticle from "./FeedArticle";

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
            if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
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
            if (e.ctrlKey || e.target.closest?.("input, textarea, select, pre, [contenteditable]")) return;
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
            {/* Arrows sit on the edges of the page content and stay vertically centred while scrolling.
                The wrapper is zero height and sticky, so the buttons need no knowledge of the sidebar. */}
            <div className="sticky top-1/2 z-40 h-0">
                <NavButton side="left" onClick={() => go(-1)} disabled={index === 0} />
                <NavButton side="right" onClick={() => go(1)} disabled={index === items.length - 1} />
            </div>

        <div ref={rootRef} className="mx-auto max-w-6xl scroll-mt-6">
            <div className="mb-4 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Latest from your journeys</span>
            </div>

            <div className="overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div key={entry.id} custom={dir} variants={slide} initial="enter" animate="center" exit="exit"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                        <FeedArticle journey={journey} entry={entry} />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Position + progress bars */}
            <div className="mt-8 border-t border-black/8 pt-4">
                <div className="mb-3 flex items-center justify-between gap-4">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                        <Sparkles className="size-3 text-[#ff5c35]" /> Swipe to explore
                    </span>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                        {String(index + 1).padStart(2, "0")} <span className="text-black/14">/</span> {String(items.length).padStart(2, "0")}
                    </span>
                </div>
                <div className="flex items-center gap-1" aria-hidden="true">
                    {items.map((item, i) => (
                        <span key={item.entry.id} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= index ? "bg-[#ff5c35]" : "bg-black/8"}`} />
                    ))}
                </div>
            </div>

        </div>
        </div>
    );
}

const NavButton = ({ side, onClick, disabled }) => {
    const Icon = side === "left" ? ArrowLeft : ArrowRight;
    const label = side === "left" ? "Previous entry" : "Next entry";
    return (
        <motion.button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label}
            whileHover={disabled ? undefined : { scale: 1.06 }} whileTap={disabled ? undefined : { scale: 0.94 }}
            className={`absolute top-0 -mt-5.5 grid size-11 place-items-center rounded-full bg-zinc-100 border border-zinc-300 text-[#18181b] shadow-md hover:border-zinc-500 transition-colors disabled:opacity-40 disabled:pointer-events-none ${side === "left" ? "left-0" : "right-0"}`}>
            <Icon className="size-4" />
        </motion.button>
    );
}

export default FeedCarousel;
