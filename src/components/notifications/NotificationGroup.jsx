import GroupHeading from "./GroupHeading";
import NotificationRow from "./rows/NotificationRow";

// One day bucket (Today, Yesterday, ...) with its rows staggered in
const NotificationGroup = ({ label, items, onRead }) => {
    return (
        <section>
            <GroupHeading label={label} count={items.length} />
            <ul className="mt-4 flex flex-col gap-3">
                {items.map((n, i) => (
                    <li key={n.id} className="animate-notif-enter" style={{ animationDelay: `${Math.min(i * 40, 240)}ms` }}>
                        <NotificationRow n={n} onRead={onRead} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default NotificationGroup
