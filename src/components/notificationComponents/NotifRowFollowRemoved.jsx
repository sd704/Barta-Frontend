import NotifRowCardFirstLine from "./NotifRowCardFirstLine";
import { UserMinus } from "lucide-react";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import VisibilityChange from "./VisibilityChange";

// follow_removed: the journal became private (or friends-only and you are not a friend), so you are no longer a follower
const NotifRowFollowRemoved = ({ n }) => {
    return (
        <div>
            <NotifRowCardFirstLine icon={<UserMinus className="h-3 w-3" />} label="Access removed" timestamp={n.timestamp} />
            <div className="mt-4 flex items-start gap-4">
                <Avatar p={n.from} />
                <div className="min-w-0 flex-1">
                    <UserAndAction p={n.from} action={<>changed who can see <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>. You no longer follow this journal.</>} />
                    <VisibilityChange change={n.change} />
                    <p className="mt-3 border-l-2 border-[#DCD7CF] pl-4 text-[13.5px] leading-relaxed text-[#6B6159]">
                        If the author opens it up again you can follow it from their profile.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default NotifRowFollowRemoved
