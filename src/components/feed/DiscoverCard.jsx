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
                <span className="micro">Suggested</span>
                <span className="micro flex items-center gap-1 text-info">
                    <Icon className="size-3" aria-hidden="true" /> {why}
                </span>
            </div>
            <JournalCard journey={journey} showAuthor />
        </>
    );
}

export default DiscoverCard;
