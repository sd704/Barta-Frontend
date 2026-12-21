import { ArrowUpRight } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import AvatarStack from "./AvatarStack"
import CoverMediaCard from "./CoverMediaCard"

// journey_followed: grouped row for the journal owner, the newest followers' faces and the full count
const NotifRowJournalFollowed = ({ n }) => {
    const others = n.totalCount - 1;
    return (
        <NotifRowFrame icon={<ArrowUpRight className="h-3 w-3" />} label="New follower" timestamp={n.timestamp} lead={<AvatarStack people={n.people} total={n.totalCount} />}>
            <p className="text-base leading-relaxed">
                <span className="font-medium text-ink group-data-unread:text-accent">{n.people[0]?.fullName ?? "Someone"}</span>
                <span className="text-ink-2">{others > 0 ? ` and ${others} ${others === 1 ? "other" : "others"} ` : " "}started following </span>
                <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>
                <span className="text-ink-2">.</span>
            </p>
            <CoverMediaCard cover={n.cover} title={n.journeyTitle} text={n.description} />
        </NotifRowFrame>
    )
}

export default NotifRowJournalFollowed
