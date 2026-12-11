import { Compass, Tag, Users } from "lucide-react";
import JournalCard from "../common/JournalCard";

const reasonIcon = { "Followed by friends": Users, "Similar tags": Tag, Public: Compass };

// A suggested journey with the reason it is suggested above the card
const DiscoverCard = ({ journey, reason, shared }) => {
    const Icon = reasonIcon[reason];
    const why = reason === "Followed by friends"
        ? `${journey.followedBy[0]}${journey.followedBy.length > 1 ? ` +${journey.followedBy.length - 1}` : ""}`
        : reason === "Similar tags" ? shared.slice(0, 2).join(", ") : "Public";

    return (
        <>
            <div className="mb-2 flex items-center justify-between gap-2 px-1">
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Suggested</span>
                <span className="flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]">
                    <Icon className="size-3" /> {why}
                </span>
            </div>
            <JournalCard journey={journey} showAuthor />
        </>
    );
}

export default DiscoverCard;
