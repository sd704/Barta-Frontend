import NotificationGroup from "./NotificationGroup";
import NotifEmptyState from "./NotifEmptyState";

// groups is [[label, notifications], ...] in display order
const NotificationGroups = ({ groups, onRead }) => {
    if (groups.length === 0) return <NotifEmptyState />;
    return (
        <div className="mt-8 space-y-14">
            {groups.map(([label, list]) => <NotificationGroup key={label} label={label} items={list} onRead={onRead} />)}
        </div>
    );
}

export default NotificationGroups
