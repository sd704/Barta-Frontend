import { useMemo, useState } from "react";
import { CloudOff } from "lucide-react";
import {
    useGetNotificationsInfiniteQuery, useGetNotificationCountsQuery, useMarkNotificationReadMutation, useMarkAllNotificationsReadMutation
} from "../redux/api/notificationApi";
import { toNotification } from "../utils/notificationAdapters";
import { apiErrorMessage } from "../utils/apiError";
import NotificationsLayout from "../components/notifications/NotificationsLayout";
import NotificationHeader from "../components/notifications/NotificationHeader";
import FilterBar from "../components/notifications/FilterBar";
import NotificationGroups from "../components/notifications/NotificationGroups";
import NotificationSidebar from "../components/notifications/NotificationSidebar";
import NotifEmptyState from "../components/notifications/NotifEmptyState";
import LoadMore from "../components/notifications/LoadMore";
import EmptyState from "../components/common/EmptyState";
import ListLoader from "../components/common/ListLoader";
import FetchOverlay from "../components/common/FetchOverlay";

const GROUP_ORDER = ["Today", "Yesterday", "This Week", "Earlier"];

const NO_ROWS = [];

// The filter runs on the API, the search box on the rows loaded so far. Mentions wait for API item 10, so that pill shows nothing.
const Notifications = () => {
    const [filter, setFilter] = useState("all") // "all" | "unread" | "connections" | "journals" | "posts" | "comments" | "mentions"
    const [query, setQuery] = useState("");
    const mentions = filter === "mentions";

    const list = useGetNotificationsInfiniteQuery(filter, { skip: mentions });
    // While a new filter loads, the old rows stay on screen. This is the filter of the rows shown, so the list animates in when its own rows arrive.
    const [shownFilter, setShownFilter] = useState(filter);
    if (list.currentData && shownFilter !== filter) setShownFilter(filter);

    const { data: counts } = useGetNotificationCountsQuery();
    const [markRead] = useMarkNotificationReadMutation();
    const [markAllRead] = useMarkAllNotificationsReadMutation();

    const rows = useMemo(() => list.data?.pages.flatMap((page) => page.rows) ?? NO_ROWS, [list.data]);
    const items = useMemo(() => {
        const now = new Date();
        return rows.map((row) => toNotification(row, now));
    }, [rows]);

    const filtered = useMemo(() => {
        if (mentions) return [];
        const q = query.trim().toLowerCase();
        return q ? items.filter((n) => JSON.stringify(n).toLowerCase().includes(q)) : items;
    }, [items, query, mentions]);

    const grouped = useMemo(() => {
        const map = new Map();
        for (const g of GROUP_ORDER) map.set(g, []);
        for (const n of filtered) map.get(n.group)?.push(n);
        return GROUP_ORDER.filter((g) => (map.get(g) ?? []).length > 0).map((g) => [g, map.get(g)]);
    }, [filtered]);

    // Each pill shows how many rows that filter holds. Mentions is 0 (item 10).
    const pillCounts = counts ? {
        all: counts.all.total,
        unread: counts.unread.total,
        connections: counts.connections.total,
        journals: counts.journals.total,
        posts: counts.posts.total,
        comments: counts.comments.total,
        mentions: 0,
    } : {};

    let results;
    if (mentions) results = <NotifEmptyState />;
    else if (list.isLoading) results = <ListLoader className="mt-8" />;
    else if (list.error) results = <EmptyState icon={CloudOff} title="Couldn't load your notifications" message={apiErrorMessage(list.error)} />;
    else results = (
        <>
            <FetchOverlay active={list.isFetching && !list.isFetchingNextPage}>
                <NotificationGroups key={shownFilter} groups={grouped} onRead={(id) => markRead(id)} />
            </FetchOverlay>
            <LoadMore hasMore={list.hasNextPage} loading={list.isFetchingNextPage} onLoad={list.fetchNextPage} />
        </>
    );

    return (
        <NotificationsLayout sidebar={<NotificationSidebar />}>
            <NotificationHeader unread={counts?.unread.total ?? 0} onMarkAll={() => markAllRead(mentions ? "all" : filter)} />
            <FilterBar filter={filter} setFilter={setFilter} counts={pillCounts} query={query} setQuery={setQuery} />
            {results}
        </NotificationsLayout>
    )
}

export default Notifications
