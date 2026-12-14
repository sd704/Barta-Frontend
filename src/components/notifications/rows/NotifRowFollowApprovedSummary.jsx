import { CheckCheck, Globe } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import AvatarStack from "./AvatarStack";

// follow_approved_summary: the journal went public, so its pending requests were approved together (one row to the owner)
const NotifRowFollowApprovedSummary = ({ n }) => {
    return (
        <NotifRowFrame icon={<CheckCheck className="h-3 w-3" />} label="Requests approved" timestamp={n.timestamp} lead={<AvatarStack people={n.people} total={n.totalCount} />}>
            <p className="text-base leading-relaxed text-ink-2">
                <span className="font-serif italic text-ink">“{n.journeyTitle}”</span> is now public, so{" "}
                <span className="font-medium text-ink">{n.totalCount} pending follow requests</span> were approved together.
            </p>
            <span className="micro mt-3 inline-flex items-center gap-1.5 rounded-full border border-divider bg-page/60 px-3 py-1 tracking-widest">
                <Globe className="h-3 w-3" aria-hidden="true" /> Public · {n.totalCount} new followers
            </span>
        </NotifRowFrame>
    )
}

export default NotifRowFollowApprovedSummary
