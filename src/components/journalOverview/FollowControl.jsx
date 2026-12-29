import { useState } from "react";
import { Heart, Check, BadgeDollarSign, UserCheck, UserMinus, Clock } from "lucide-react";
import cn from "../../utils/cn";
import Button from "../common/Button";
import DeleteConfirmModal from "../common/DeleteConfirmModal";

// Follow button for other people's journeys, changes with the access relation
// follow / unfollow / busy come from useFollowJournal
const FollowControl = ({ journey, relation, follow, unfollow, busy }) => {
    const [confirming, setConfirming] = useState(false);
    const following = journey.followStatus === "active";

    if (relation === "not-subscribed")
        return <Button variant="accent" to={`/journal/${journey.id}/subscribe`} icon={BadgeDollarSign} className="px-4">Subscribe · $5</Button>;

    // Unfollowing gives up the approval, so it asks first
    if (relation === "approved")
        return (
            <>
                <Button variant="raised" onClick={() => setConfirming(true)} disabled={busy} title="Unfollow">
                    <Check className="size-4 text-success" strokeWidth={2.25} aria-hidden="true" /> Approved · Following
                </Button>
                <DeleteConfirmModal open={confirming} onClose={() => setConfirming(false)} title="Unfollow this journal?"
                    confirmLabel="Unfollow" confirmIcon={UserMinus} busy={busy}
                    onConfirm={async () => { await unfollow(); setConfirming(false); }}>
                    You will lose access to the entries of “{journey.title}”. To read them again, {journey.by.fullName} has to approve a new request.
                </DeleteConfirmModal>
            </>
        );

    if (relation === "not-selected")
        return <Button onClick={follow} disabled={busy} icon={UserCheck} className="px-4">Request to follow</Button>;

    if (relation === "pending")
        return (
            <Button variant="raised" onClick={unfollow} disabled={busy} title="Cancel request">
                <Clock className="size-4 text-warning" strokeWidth={2.25} aria-hidden="true" /> Pending approval
            </Button>
        );

    return (
        <>
            <Button variant={following ? "accent" : "raised"} onClick={following ? unfollow : follow} disabled={busy} aria-pressed={following} className="group">
                <Heart className={cn("size-4", !following && "group-hover:fill-accent group-hover:stroke-accent")} strokeWidth={2.25}
                    fill={following ? "currentColor" : "none"} aria-hidden="true" />
                {following ? "Following" : "Follow Journey"}
            </Button>
            {/* Paying and following are separate: a subscriber can read without following */}
            {relation === "subscribed" && (
                <span className="inline-flex h-11 items-center gap-2 rounded-full border border-faint px-6 font-mono text-sm tracking-wider text-ink-2">
                    <Check className="size-4 text-success" strokeWidth={2.25} aria-hidden="true" /> Subscribed
                </span>
            )}
        </>
    );
}

export default FollowControl;
