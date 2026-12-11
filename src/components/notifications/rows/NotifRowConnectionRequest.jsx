import { UserPlus } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import CustomButton from "./CustomButton";

const NotifRowConnectionRequest = ({ n }) => {
    return (
        <NotifRowFrame icon={<UserPlus className="h-3 w-3" />} label="Connection request" timestamp={n.timestamp} lead={<Avatar p={n.from} size={48} />}>
            <UserAndAction p={n.from} action={`would like to follow your journeys · ${n.mutuals} mutual`} />
            {n.note && (
                <blockquote className="mt-3 border-l-2 border-[#DCD7CF] pl-4 font-serif text-[16px] italic leading-relaxed text-[#201914]/80">
                    “{n.note}”
                </blockquote>
            )}
            <div className="mt-4 flex items-center gap-2">
                <CustomButton size="sm" className="rounded-full">Accept</CustomButton>
                <CustomButton size="sm" variant="ghost" className="rounded-full text-[#6B6159] hover:text-[#201914]">Later</CustomButton>
                <CustomButton size="sm" variant="ghost" className="rounded-full text-[#6B6159] hover:text-[#201914]">View profile</CustomButton>
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowConnectionRequest
