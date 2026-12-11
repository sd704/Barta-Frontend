import { useMemo, useState } from "react";
import { notifications as seedNotifications, filterCounts, JOURNAL_TYPES } from "../mockData/notifications"
import NotificationsLayout from "../components/notifications/NotificationsLayout";
import NotificationHeader from "../components/notifications/NotificationHeader";
import FilterBar from "../components/notifications/FilterBar";
import NotificationGroups from "../components/notifications/NotificationGroups";
import NotificationSidebar from "../components/notifications/NotificationSidebar";

const GROUP_ORDER = ["Today", "Yesterday", "This Week", "Earlier"];

const matchesFilter = (n, f) => {
    switch (f) {
        case "all": return true;
        case "unread": return n.unread;
        case "connections": return n.type === "connection_request" || n.type === "connection_accepted";
        case "journals": return JOURNAL_TYPES.includes(n.type);
        case "posts": return n.type === "post_likes" || n.type === "post_comment";
        case "comments": return (n.type === "post_comment" || n.type === "comment_reply" || n.type === "journal_comment");
        case "mentions": return n.type === "mention";
    }
}

const Notifications = () => {
    const [items, setItems] = useState(seedNotifications);
    const [filter, setFilter] = useState("all") // type FilterKey =  | "all"  | "unread"  | "connections"  | "journals"  | "posts"  | "comments"  | "mentions";
    const [query, setQuery] = useState("");
    const counts = useMemo(() => filterCounts(items), [items]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return items.filter((n) => {
            if (!matchesFilter(n, filter)) return false;
            if (!q) return true;
            return JSON.stringify(n).toLowerCase().includes(q);
        });
    }, [items, filter, query]);

    const grouped = useMemo(() => {
        const map = new Map();
        for (const g of GROUP_ORDER) map.set(g, []);
        for (const n of filtered) map.get(n.group)?.push(n);
        return GROUP_ORDER.filter((g) => (map.get(g) ?? []).length > 0).map((g) => [g, map.get(g)]);
    }, [filtered]);

    const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
    const markRead = (id) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));

    return (
        <NotificationsLayout sidebar={<NotificationSidebar />}>
            <NotificationHeader unread={counts.unread} onMarkAll={markAllRead} />
            <FilterBar filter={filter} setFilter={setFilter} counts={counts} query={query} setQuery={setQuery} />
            <NotificationGroups groups={grouped} onRead={markRead} />
        </NotificationsLayout>
    )
}

export default Notifications