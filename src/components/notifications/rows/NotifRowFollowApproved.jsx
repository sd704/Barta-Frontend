import { BadgeCheck } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import JournalChip from "./JournalChip";
import CustomButton from "./CustomButton";

// follow_approved: the owner approved your follow request
const NotifRowFollowApproved = ({ n }) => {
    return (
        <NotifRowFrame icon={<BadgeCheck className="h-3 w-3" />} label="Request approved" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={<>approved your request to follow <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>. Every entry is now open to you.</>} />
            <JournalChip cover={n.cover} title={n.journeyTitle} sub="Now following" />
            <div className="mt-4">
                <CustomButton size="sm" className="rounded-full">Start reading</CustomButton>
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowFollowApproved
