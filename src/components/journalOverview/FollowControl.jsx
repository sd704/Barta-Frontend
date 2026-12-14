import { Heart, Check, BadgeDollarSign, UserCheck, Clock } from "lucide-react";
import cn from "../../utils/cn";
import Button from "../common/Button";

// Follow button for other people's journeys, changes with the access relation
const FollowControl = ({ slug, relation, following, setFollowing, requestFollow, cancelRequest, approve }) => {

    if (relation === "not-subscribed")
        return <Button variant="accent" to={`/journal/${slug}/subscribe`} icon={BadgeDollarSign} className="px-4">Subscribe · $5</Button>;

    if (relation === "subscribed" || relation === "approved")
        return (
            <span className="inline-flex h-11 items-center gap-2 rounded-full border border-faint px-6 font-mono text-sm tracking-wider text-ink-2">
                <Check className="size-4 text-success" strokeWidth={2.25} aria-hidden="true" /> {relation === "subscribed" ? "Subscribed" : "Approved"} · Following
            </span>
        );

    if (relation === "not-selected")
        return <Button onClick={requestFollow} icon={UserCheck} className="px-4">Request to follow</Button>;

    if (relation === "pending")
        return (
            <span className="inline-flex flex-wrap items-center gap-3">
                <Button variant="raised" onClick={cancelRequest} title="Cancel request">
                    <Clock className="size-4 text-warning" strokeWidth={2.25} aria-hidden="true" /> Pending approval
                </Button>
                {/* Demo only: simulates the author approving the request */}
                <Button variant="ghost" size="sm" onClick={approve} className="border border-dashed border-faint hover:border-muted">
                    Demo: author approves
                </Button>
            </span>
        );

    return (
        <Button variant={following ? "accent" : "raised"} onClick={() => setFollowing((f) => !f)} aria-pressed={following} className="group">
            <Heart className={cn("size-4", !following && "group-hover:fill-accent group-hover:stroke-accent")} strokeWidth={2.25}
                fill={following ? "currentColor" : "none"} aria-hidden="true" />
            {following ? "Following" : "Follow Journey"}
        </Button>
    );
}

export default FollowControl;
