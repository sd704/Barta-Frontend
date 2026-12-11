import { Clock } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import AvatarStack from "./AvatarStack";
import CustomButton from "./CustomButton";

// follow_request: grouped row for the journal owner, people asked to follow an approved-only journal
const NotifRowFollowRequest = ({ n }) => {
    const others = n.totalCount - 1;
    return (
        <NotifRowFrame icon={<Clock className="h-3 w-3" />} label={`Follow request · ${n.journeyTitle}`} timestamp={n.timestamp} lead={<AvatarStack people={n.people} total={n.totalCount} />}>
            <p className="text-[15px] leading-relaxed">
                <span className="font-medium text-zinc-900">{n.people[0].fullName}</span>
                <span className="text-zinc-700">{others > 0 ? ` and ${others} ${others === 1 ? "other" : "others"} ` : " "}asked to follow </span>
                <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>
                <span className="text-zinc-700">.</span>
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#6B6159]">Only approved followers can read this journal.</p>
            <div className="mt-4 flex items-center gap-2">
                <CustomButton size="sm" className="rounded-full">{others > 0 ? "Approve all" : "Approve"}</CustomButton>
                <CustomButton size="sm" variant="ghost" className="rounded-full text-[#6B6159] hover:text-[#201914]">Review</CustomButton>
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowFollowRequest
