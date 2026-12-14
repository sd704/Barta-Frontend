import { UserMinus } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import VisibilityChange from "./VisibilityChange";

// follow_removed: the journal became private (or friends-only and you are not a friend), so you are no longer a follower
const NotifRowFollowRemoved = ({ n }) => {
    return (
        <NotifRowFrame icon={<UserMinus className="h-3 w-3" />} label="Access removed" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={<>changed who can see <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>. You no longer follow this journal.</>} />
            <VisibilityChange change={n.change} />
            <p className="mt-3 border-l-2 border-divider pl-4 text-sm leading-relaxed text-muted">
                If the author opens it up again you can follow it from their profile.
            </p>
        </NotifRowFrame>
    )
}

export default NotifRowFollowRemoved
