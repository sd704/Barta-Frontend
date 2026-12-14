import { Trash2 } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import CoverMediaCard from "./CoverMediaCard";

// journal_deleted: same layout as journal_created, from the copies stored on the notification (the journal itself is gone)
const NotifRowJournalDeleted = ({ n }) => {
    return (
        <NotifRowFrame icon={<Trash2 className="h-3 w-3" />} label="Journal deleted" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={<>deleted <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>. Its entries and your follow are gone.</>} />
            <CoverMediaCard cover={n.cover} title={<span className="line-through decoration-muted">{n.journeyTitle}</span>} text="No longer available">
                {n.category && <span className="micro mt-2 inline-block tracking-widest text-accent">{n.category}</span>}
            </CoverMediaCard>
        </NotifRowFrame>
    )
}

export default NotifRowJournalDeleted
