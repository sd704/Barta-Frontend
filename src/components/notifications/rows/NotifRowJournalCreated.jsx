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
                {n.category && <span className="micro mt-2 inline-block tracking-widest text-accent">{n.category}</span>}
            </CoverMediaCard>
        </NotifRowFrame>
    )
}

export default NotifRowJournalCreated
