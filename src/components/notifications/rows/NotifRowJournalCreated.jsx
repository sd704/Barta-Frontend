import { BookPlus } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import CoverMediaCard from "./CoverMediaCard";

// journal_created: an author you pay (subscriber) started a journal
const NotifRowJournalCreated = ({ n }) => {
    return (
        <NotifRowFrame icon={<BookPlus className="h-3 w-3" />} label="New journal" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action="started a new journal, and as a subscriber you can read it from day one." />
            <CoverMediaCard cover={n.cover} title={n.journeyTitle} text={n.description}>
                <span className="mt-2 inline-block font-mono text-[10.5px] uppercase tracking-[0.18em] text-orange-600">{n.category}</span>
            </CoverMediaCard>
        </NotifRowFrame>
    )
}

export default NotifRowJournalCreated
