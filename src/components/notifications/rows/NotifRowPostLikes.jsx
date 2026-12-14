import { Heart } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import AvatarStack from "./AvatarStack";

const NotifRowPostLikes = ({ n }) => {
    return (
        <NotifRowFrame icon={<Heart className="h-3 w-3 animate-heart-pulse" />} label="Appreciation" timestamp={n.timestamp} lead={<AvatarStack people={n.people} total={n.totalCount} />}>
            <p className="text-base leading-relaxed text-ink">
                <span className="font-medium group-data-unread:text-accent">{n.people[0].fullName}</span>
                <span className="text-muted">{" "}and {n.totalCount - 1} others responded to{" "}</span>
                <span className="font-serif italic text-ink">“{n.postTitle}”</span>
            </p>
        </NotifRowFrame>
    )
}

export default NotifRowPostLikes
