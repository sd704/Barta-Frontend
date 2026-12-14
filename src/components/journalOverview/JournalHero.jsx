import { motion } from "motion/react";
import { fadeUp } from "../../utils/animations";

// 2:1 page layout from large up: intro with the timeline below it (children) on the left, sidebar (stats, then the rest) on the right.
// Below large both columns dissolve (display: contents) into one stack: intro, stats as a compact row, timeline, then the rest.
const JournalHero = ({ intro, stats, sidebar, children }) => {
    return (
        <div className="grid grid-cols-1 items-start gap-8 large:cols-2-1">
            <div className="contents large:block large:min-w-0">
                <motion.section className="order-1 min-w-0" {...fadeUp()}>{intro}</motion.section>
                <div className="order-3 min-w-0">{children}</div>
            </div>
            <aside className="contents large:flex large:flex-col large:gap-4">
                <motion.div className="order-2" {...fadeUp()}>{stats}</motion.div>
                <motion.div className="order-4 flex flex-col gap-4" {...fadeUp()}>{sidebar}</motion.div>
            </aside>
        </div>
    );
}

export default JournalHero;
