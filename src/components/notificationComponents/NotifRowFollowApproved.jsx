import NotifRowCardFirstLine from "./NotifRowCardFirstLine";
import { BadgeCheck } from "lucide-react";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import JourneyChip from "./JourneyChip";
import CustomButton from "./CustomButton";

// follow_approved: the owner approved your follow request
const NotifRowFollowApproved = ({ n }) => {
    return (
        <div>
            <NotifRowCardFirstLine icon={<BadgeCheck className="h-3 w-3" />} label="Request approved" timestamp={n.timestamp} />
            <div className="mt-4 flex items-start gap-4">
                <Avatar p={n.from} />
                <div className="min-w-0 flex-1">
                    <UserAndAction p={n.from} action={<>approved your request to follow <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>. Every entry is now open to you.</>} />
                    <JourneyChip cover={n.cover} title={n.journeyTitle} sub="Now following" />
                    <div className="mt-4">
                        <CustomButton size="sm" className="rounded-full bg-orange-600 text-[#FDFAF4] hover:bg-orange-500">Start reading</CustomButton>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotifRowFollowApproved
