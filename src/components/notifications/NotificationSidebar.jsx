import NotificationSidebarCard from "./NotificationSidebarCard";
import NotificationSidebarStat from "./NotificationSidebarStat";
import { sidebarData } from "../../mockData/notifications"

const NotificationSidebar = () => {
    const s = sidebarData;
    return (
        <aside className="@container">
            <div className="grid grid-cols-1 items-start gap-8 @2xl:grid-cols-3 large:sticky large:top-24 large:grid-cols-1!">
                <NotificationSidebarCard title="This week" mono="WK 26 / 26">
                    <div className="flex flex-col gap-4">
                        <NotificationSidebarStat label="New connections" value={s.connectionsThisWeek.length} />
                        <div className="flex -space-x-2">
                            {s.connectionsThisWeek.map((p) => (
                                <img key={p.handle} src={p.avatar} alt={p.fullName} className="size-8 rounded-full border-2 border-card object-cover" />
                            ))}
                        </div>
                        <div className="h-px bg-divider" />
                        <NotificationSidebarStat label="New journey followers" value={s.newJourneyFollowers} />
                        <NotificationSidebarStat label="Unread messages" value={s.unreadMessages} />
                    </div>
                </NotificationSidebarCard>

                <NotificationSidebarCard title="Most active journey" mono="Live">
                    <p className="font-serif text-lg leading-snug text-ink">{s.mostActiveJourney.title}</p>
                    <p className="mt-1 text-sm text-muted">{s.mostActiveJourney.activity}</p>
                </NotificationSidebarCard>

                <NotificationSidebarCard title="Recent mentions" mono={`${s.recentMentions.length}`}>
                    <ul className="flex flex-col gap-3">
                        {s.recentMentions.map((m, i) => (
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
