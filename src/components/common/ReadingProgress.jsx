import { motion, useScroll, useSpring, useTransform } from "motion/react";

// Pages scroll inside their own h-screen container, not the window, so progress follows that container.
// Render as the first child of the scrolling element.
const ReadingProgress = ({ containerRef }) => {
    const { scrollYProgress } = useScroll({ container: containerRef });
    const spring = useSpring(scrollYProgress, { stiffness: 300, damping: 40, restDelta: 0.001 });
    // The spring can overshoot past 1 when the page height jumps (e.g. opening a comment editor),
    // a bar wider than the page adds a horizontal scrollbar, which shifts the scroll and loops into a flicker
    const scaleX = useTransform(spring, (v) => Math.min(1, Math.max(0, v)));

    return (
        <div className="sticky top-0 z-40 h-0.5 w-full overflow-hidden">
            <motion.div className="h-full origin-left bg-[#ff5c35]" style={{ scaleX }} />
        </div>
    );
}

export default ReadingProgress;
