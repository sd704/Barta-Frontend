import NotifRowCardFirstLine from "./NotifRowCardFirstLine";
import { Flag } from "lucide-react";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";

// journey_completed: a journal you follow was marked completed
const NotifRowJourneyCompleted = ({ n }) => {
    return (
        <div>
            <NotifRowCardFirstLine icon={<Flag className="h-3 w-3" />} label={`Journey · ${n.journeyTitle}`} timestamp={n.timestamp} />
            <div className="mt-4 flex items-start gap-4">
                <Avatar p={n.from} />
                <div className="min-w-0 flex-1">
                    <UserAndAction p={n.from} action={<>finished a journey you follow, <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>.</>} />
                    <div className="mt-4 flex items-center gap-4 overflow-hidden rounded-xl border border-[#DCD7CF] bg-[#FDFAF4]/60 p-3">
                        <img src={n.cover} alt="" className="h-14 w-14 shrink-0 rounded-md object-cover" />
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6B6159]">
                                <span>Complete</span>
                                <span>{n.entryCount} entries</span>
                            </div>
                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCD7CF]/60">
                                <div className="h-full w-full rounded-full bg-orange-600" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotifRowJourneyCompleted
