import { ArrowUpRight } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"
import JournalChip from "./JournalChip"

const NotifRowJournalFollowed = ({ n }) => {
    return (
        <NotifRowFrame icon={<ArrowUpRight className="h-3 w-3" />} label="New follower" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={<>started following <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>.</>} />
            <JournalChip cover={n.cover} title={n.journeyTitle} />
        </NotifRowFrame>
    )
}

export default NotifRowJournalFollowed
