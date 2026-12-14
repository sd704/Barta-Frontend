import { Clock } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import AvatarStack from "./AvatarStack";
import Button from "../../common/Button";

// follow_request: grouped row for the journal owner, people asked to follow an approved-only journal
const NotifRowFollowRequest = ({ n }) => {
    const others = n.totalCount - 1;
    return (
        <NotifRowFrame icon={<Clock className="h-3 w-3" />} label={`Follow request · ${n.journeyTitle}`} timestamp={n.timestamp} lead={<AvatarStack people={n.people} total={n.totalCount} />}>
            <p className="text-base leading-relaxed">
                <span className="font-medium text-ink group-data-unread:text-accent">{n.people[0].fullName}</span>
                <span className="text-ink-2">{others > 0 ? ` and ${others} ${others === 1 ? "other" : "others"} ` : " "}asked to follow </span>
                <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>
                <span className="text-ink-2">.</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">Only approved followers can read this journal.</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button variant="accent" size="sm">{others > 0 ? "Approve all" : "Approve"}</Button>
                <Button variant="ghost" size="sm">Review</Button>
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowFollowRequest
