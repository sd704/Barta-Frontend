import { motion } from "motion/react";
import JournalCard from "./JournalCard";
import { fadeUp, DUR, EASE_OUT } from "../../utils/animations";

// onPin: the owner's grid, each card gets a pin / unpin button; layout slides cards to their new place when pinning reorders them
const JournalGrid = ({ journeys, showAuthor = false, onPin }) => {
    return (
        <div className="@container">
            <div className="grid grid-cols-1 gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {journeys.map((journey, i) => (
                    <motion.div key={journey.slug} layout="position" {...fadeUp(i)}
                        transition={{ ...fadeUp(i).transition, layout: { duration: DUR.enter, ease: EASE_OUT } }}>
                        <JournalCard journey={journey} showAuthor={showAuthor} onPin={onPin} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default JournalGrid;
