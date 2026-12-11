import { motion } from "motion/react";
import { fadeUp } from "../../utils/animations";

// Intro on the left, sidebar (stats, AI summary) on the right from lg up
const JournalHero = ({ intro, sidebar }) => {
    return (
        <motion.section className="mt-6" {...fadeUp()}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">
                <div className="min-w-0">{intro}</div>
                <aside className="space-y-4">{sidebar}</aside>
            </div>
        </motion.section>
    );
}

export default JournalHero;
