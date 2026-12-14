import { BadgeCheck } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import CoverMediaCard from "./CoverMediaCard";

// follow_approved: the owner approved your follow request
const NotifRowFollowApproved = ({ n }) => {
    return (
        <NotifRowFrame icon={<BadgeCheck className="h-3 w-3" />} label="Request approved" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={<>approved your request to follow <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>. Every entry is now open to you.</>} />
            <CoverMediaCard cover={n.cover} title={n.journeyTitle} text={n.description} />
        </NotifRowFrame>
    )
}

export default NotifRowFollowApproved
