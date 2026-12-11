import { Heart } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import AvatarStack from "./AvatarStack";

const NotifRowPostLikes = ({ n }) => {
    return (
        <NotifRowFrame icon={<Heart className="h-3 w-3 animate-heart-pulse" />} label="Appreciation" timestamp={n.timestamp} lead={<AvatarStack people={n.people} total={n.totalCount} />}>
            <p className="text-[15px] leading-relaxed text-[#201914]">
                <span className="font-medium">{n.people[0].fullName}</span>
                <span className="text-[#6B6159]">{" "}and {n.totalCount - 1} others responded to{" "}</span>
                <span className="font-serif italic text-[#201914]">“{n.postTitle}”</span>
            </p>
        </NotifRowFrame>
    )
}

export default NotifRowPostLikes
