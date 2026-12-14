import { motion } from "motion/react";
import DiscoverCard from "./DiscoverCard";
import { fadeUp } from "../../utils/animations";

// items: [{ journey, reason, shared }]
const DiscoverGrid = ({ items }) => {
    return (
        <div className="@container">
            <div className="grid grid-cols-1 gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {items.map(({ journey, reason, shared }, i) => (
                    <motion.div key={journey.slug} {...fadeUp(i)}>
                        <DiscoverCard journey={journey} reason={reason} shared={shared} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default DiscoverGrid;
