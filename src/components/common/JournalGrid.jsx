import { motion } from "motion/react";
import JournalCard from "./JournalCard";
import { fadeUp } from "../../utils/animations";

const JournalGrid = ({ journeys, showAuthor = false }) => {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {journeys.map((journey, i) => (
                <motion.div key={journey.slug} {...fadeUp(i)}>
                    <JournalCard journey={journey} showAuthor={showAuthor} />
                </motion.div>
            ))}
        </div>
    );
}

export default JournalGrid;
