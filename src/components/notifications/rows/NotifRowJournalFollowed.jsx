import { ArrowUpRight } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"
import CoverMediaCard from "./CoverMediaCard"

const NotifRowJournalFollowed = ({ n }) => {
    return (
        <NotifRowFrame icon={<ArrowUpRight className="h-3 w-3" />} label="New follower" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={<>started following <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>.</>} />
            <CoverMediaCard cover={n.cover} title={n.journeyTitle} text={n.description} />
        </NotifRowFrame>
    )
}

export default NotifRowJournalFollowed
