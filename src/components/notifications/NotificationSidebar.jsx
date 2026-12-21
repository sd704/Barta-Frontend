import NotificationSidebarCard from "./NotificationSidebarCard";
import NotificationSidebarStat from "./NotificationSidebarStat";
import Avatar from "./rows/Avatar";
import { sidebarData } from "../../mockData/notifications"
import { useGetNotificationSummaryQuery } from "../../redux/api/notificationApi";
import { useGetAllChatsQuery } from "../../redux/api/chatApi";
import { initialsOf } from "../../utils/journalAdapters";

// ISO week of the year: "WK 52 / 26"
const weekLabel = (date) => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7)); // the Thursday of this week decides the year
    const week = Math.ceil(((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7);
    return `WK ${week} / ${String(d.getUTCFullYear()).slice(2)}`;
};

// "This week" and "Most active journey" come from the API summary, unread messages from the chat list.
// "Recent mentions" keeps its demo data until mentions exist (API item 10).
const NotificationSidebar = () => {
    const { data: summary } = useGetNotificationSummaryQuery();
    const { data: chats } = useGetAllChatsQuery();

    const people = (summary?.newConnections.people ?? []).map((p) => ({ id: p._id, fullName: p.fullName, avatar: p.pfp || null, initials: initialsOf(p) }));
    const unreadMessages = (chats ?? []).reduce((sum, chat) => sum + (chat.unread ?? 0), 0);
    const active = summary?.mostActiveJourney;
    const mentions = sidebarData.recentMentions;

    return (
        <aside className="@container">
            <div className="grid grid-cols-1 items-start gap-8 @2xl:grid-cols-3 large:sticky large:top-24 large:grid-cols-1!">
                <NotificationSidebarCard title="This week" mono={weekLabel(new Date())}>
                    <div className="flex flex-col gap-4">
                        <NotificationSidebarStat label="New connections" value={summary?.newConnections.count ?? "–"} />
                        {people.length > 0 && (
                            <div className="flex -space-x-2">
                                {people.map((p) => <Avatar key={p.id} p={p} size={32} />)}
                            </div>
                        )}
                        <div className="h-px bg-divider" />
                        <NotificationSidebarStat label="New journey followers" value={summary?.newFollowers ?? "–"} />
                        <NotificationSidebarStat label="Unread messages" value={chats ? unreadMessages : "–"} />
                    </div>
                </NotificationSidebarCard>

                <NotificationSidebarCard title="Most active journey" mono="Live">
                    {active ? (
                        <>
                            <p className="font-serif text-lg leading-snug text-ink">{active.title}</p>
                            <p className="mt-1 text-sm text-muted">{active.entryCount} new {active.entryCount === 1 ? "entry" : "entries"} this week</p>
                        </>
                    ) : (
                        <p className="text-sm text-muted">{summary ? "No new entries in your journeys this week." : "–"}</p>
                    )}
                </NotificationSidebarCard>

                <NotificationSidebarCard title="Recent mentions" mono={`${mentions.length}`}>
                    <ul className="flex flex-col gap-3">
                        {mentions.map((m, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <img src={m.from.avatar} alt={m.from.fullName} className="size-8 rounded-full border border-divider object-cover" />
                                <div className="min-w-0">
                                    <p className="text-sm text-ink">
                                        <span className="font-medium">{m.from.fullName}</span>
                                    </p>
                                    <p className="truncate text-sm text-muted">{m.where}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </NotificationSidebarCard>

                <p className="micro col-span-full px-1 tracking-widest text-muted/80">
                    — A quiet log. No alerts, no badges.
                </p>
            </div>
        </aside>
    );
}

export default NotificationSidebar
