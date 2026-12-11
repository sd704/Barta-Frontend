import { motion } from "motion/react";
import DiscoverCard from "./DiscoverCard";
import { fadeUp } from "../../utils/animations";

// items: [{ journey, reason, shared }]
const DiscoverGrid = ({ items }) => {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {items.map(({ journey, reason, shared }, i) => (
                <motion.div key={journey.slug} {...fadeUp(i)}>
                    <DiscoverCard journey={journey} reason={reason} shared={shared} />
                </motion.div>
            ))}
        </div>
    );
}

export default DiscoverGrid;
