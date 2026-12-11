import { ArrowUpRight } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import CoverMediaCard from "./CoverMediaCard";

const NotifRowJournalEntry = ({ n }) => {
    return (
        <NotifRowFrame icon={<ArrowUpRight className="h-3 w-3" />} label={`Journey · ${n.journeyTitle}`} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action="added a new entry to a journey you follow." />
            <CoverMediaCard cover={n.cover} title={n.entryTitle} text={n.entryExcerpt} />
        </NotifRowFrame>
    )
}

export default NotifRowJournalEntry
