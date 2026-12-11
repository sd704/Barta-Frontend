import { Trash2 } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import JournalChip from "./JournalChip";

// journal_deleted: the journal is gone, so only the copied title and author name are shown (no link, no cover)
const NotifRowJournalDeleted = ({ n }) => {
    return (
        <NotifRowFrame icon={<Trash2 className="h-3 w-3" />} label="Journal deleted" timestamp={n.timestamp}>
            <p className="text-[15px] leading-relaxed text-zinc-700">
                <span className="font-medium text-zinc-900">{n.authorName}</span> deleted{" "}
                <span className="font-serif italic text-[#201914]">“{n.journalTitle}”</span>. Its entries and your follow are gone.
            </p>
            <div className="opacity-70">
                <JournalChip title={<span className="line-through decoration-[#6B6159]/60">{n.journalTitle}</span>} sub="No longer available" />
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowJournalDeleted
