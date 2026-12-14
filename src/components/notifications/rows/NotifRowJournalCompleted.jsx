import { Flag } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";

// journey_completed: a journal you follow was marked completed
const NotifRowJournalCompleted = ({ n }) => {
    return (
        <NotifRowFrame icon={<Flag className="h-3 w-3" />} label={`Journey · ${n.journeyTitle}`} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={<>finished a journey you follow, <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>.</>} />
            <div className="mt-4 flex items-center gap-4 overflow-hidden rounded-xl border border-divider bg-card p-4">
                <img src={n.cover} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                    <div className="micro flex flex-wrap items-center justify-between gap-x-3 gap-y-1 tracking-widest">
                        <span>Complete</span>
                        <span>{n.entryCount} entries</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-divider/60">
                        <div className="h-full w-full rounded-full bg-accent" />
                    </div>
                </div>
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowJournalCompleted
