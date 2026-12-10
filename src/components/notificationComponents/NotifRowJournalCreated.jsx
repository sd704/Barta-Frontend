import NotifRowCardFirstLine from "./NotifRowCardFirstLine";
import { BookPlus } from "lucide-react";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";

// journal_created: an author you pay (subscriber) started a journal
const NotifRowJournalCreated = ({ n }) => {
    return (
        <div>
            <NotifRowCardFirstLine icon={<BookPlus className="h-3 w-3" />} label="New journal" timestamp={n.timestamp} />
            <div className="mt-4 flex items-start gap-4">
                <Avatar p={n.from} />
                <div className="min-w-0 flex-1">
                    <UserAndAction p={n.from} action="started a new journal, and as a subscriber you can read it from day one." />
                    <div className="mt-4 flex gap-4 overflow-hidden rounded-xl border border-[#DCD7CF] bg-[#FDFAF4]/60">
                        {/* The image is positioned inside the cell, so it fills it top to bottom (cropped, never stretched) and can't change the card's height */}
                        <div className="relative min-h-24 w-28 shrink-0 sm:min-h-28 sm:w-32">
                            <img src={n.cover} alt="" className="absolute inset-0 size-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1 py-3 pr-4">
                            <p className="font-serif text-[18px] leading-snug text-[#201914]">{n.journeyTitle}</p>
                            <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-[#6B6159]">{n.description}</p>
                            <span className="mt-2 inline-block font-mono text-[10.5px] uppercase tracking-[0.18em] text-orange-600">{n.category}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotifRowJournalCreated
