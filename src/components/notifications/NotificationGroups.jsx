import { motion } from "motion/react";
import NotificationGroup from "./NotificationGroup";
import NotifEmptyState from "./NotifEmptyState";

const variants = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.05 } } };

// groups is [[label, notifications], ...] in display order.
// Rows rise in one after another across all the groups, like the people and chat lists. The page gives this a key per filter, so it plays again
// when the filter changes. A row that arrives later (live, or from "Load more") only animates itself.
const NotificationGroups = ({ groups, onRead }) => {
    if (groups.length === 0) return <NotifEmptyState />;
    return (
        <motion.div variants={variants} initial="initial" animate="animate" className="mt-8 flex flex-col gap-12">
            {groups.map(([label, list]) => <NotificationGroup key={label} label={label} items={list} onRead={onRead} />)}
        </motion.div>
    );
}

export default NotificationGroups
