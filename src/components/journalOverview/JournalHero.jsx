import { motion } from "motion/react";
import { fadeUp } from "../../utils/animations";
import StatsPopup from "./StatsPopup";

// 2:1 page layout from large up: intro with the timeline below it (children) on the left, sidebar (stats, then the rest) on the right.
// Below large the sidebar is not on the page, a button between the intro and the timeline opens it in a popup.
const JournalHero = ({ intro, stats, sidebar, children }) => {
    return (
        <div className="grid grid-cols-1 items-start gap-8 large:cols-2-1">
            <div className="contents large:block large:min-w-0">
                <motion.section className="min-w-0" {...fadeUp()}>{intro}</motion.section>
                <motion.div className="large:hidden" {...fadeUp()}>
                    <StatsPopup title={sidebar ? "Stats & summary" : "Stats"}>{stats}{sidebar}</StatsPopup>
                </motion.div>
                <div className="min-w-0">{children}</div>
            </div>
            <aside className="hidden large:flex large:flex-col large:gap-4">
                <motion.div {...fadeUp()}>{stats}</motion.div>
                <motion.div className="flex flex-col gap-4" {...fadeUp()}>{sidebar}</motion.div>
            </aside>
        </div>
    );
}

export default JournalHero;
