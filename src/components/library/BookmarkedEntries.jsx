import { motion } from "motion/react";
import BookmarkedEntryCard from "./BookmarkedEntryCard";
import { fadeUp } from "../../utils/animations";

// items: [{ journey, entry }]
const BookmarkedEntries = ({ items }) => {
    return (
        <div className="@container">
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2">
                {items.map(({ journey, entry }, i) => (
                    <motion.div key={`${journey.slug}-${entry.id}`} {...fadeUp(i)}>
                        <BookmarkedEntryCard journey={journey} entry={entry} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default BookmarkedEntries;
