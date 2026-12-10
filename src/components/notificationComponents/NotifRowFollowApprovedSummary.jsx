import NotifRowCardFirstLine from "./NotifRowCardFirstLine";
import { CheckCheck, Globe } from "lucide-react";
import AvatarStack from "./AvatarStack";

// follow_approved_summary: the journal went public, so its pending requests were approved together (one row to the owner)
const NotifRowFollowApprovedSummary = ({ n }) => {
    return (
        <div>
            <NotifRowCardFirstLine icon={<CheckCheck className="h-3 w-3" />} label="Requests approved" timestamp={n.timestamp} />
            <div className="mt-4 flex items-start gap-4">
                <AvatarStack people={n.people} total={n.totalCount} />
                <div className="min-w-0 flex-1">
                    <p className="text-[15px] leading-relaxed text-zinc-700">
                        <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span> is now public, so{" "}
                        <span className="font-medium text-zinc-900">{n.totalCount} pending follow requests</span> were approved together.
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#DCD7CF] bg-[#F2EEE6]/60 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6B6159]">
                        <Globe className="h-3 w-3" /> Public · {n.totalCount} new followers
                    </span>
                </div>
            </div>
        </div>
    )
}

export default NotifRowFollowApprovedSummary
