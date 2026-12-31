import { motion } from "motion/react";
import GroupHeading from "./GroupHeading";
import NotificationRow from "./rows/NotificationRow";

const variants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

// One day bucket (Today, Yesterday, ...). NotificationGroups staggers its rows in
const NotificationGroup = ({ label, items, onRead }) => {
    return (
        <section>
            <GroupHeading label={label} count={items.length} />
            <ul className="mt-4 flex flex-col gap-3">
                {items.map((n) => (
                    <motion.li key={n.id} variants={variants} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
                        <NotificationRow n={n} onRead={onRead} />
                    </motion.li>
                ))}
            </ul>
        </section>
    );
}

export default NotificationGroup
