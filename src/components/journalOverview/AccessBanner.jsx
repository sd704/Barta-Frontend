import { BadgeDollarSign, Lock, Clock } from "lucide-react";
import Button from "../common/Button";

// Shown above the timeline when the viewer has "titles" or "hidden" access
const AccessBanner = ({ journalId, relation, owner, requestFollow, busy }) => {
    const paid = relation === "not-subscribed";
    return (
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-dashed border-faint bg-card p-5 medium:flex-row medium:items-center medium:justify-between">
            <div className="flex items-start gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-on-ink">
                    {paid ? <BadgeDollarSign className="size-5" aria-hidden="true" /> : <Lock className="size-5" aria-hidden="true" />}
                </div>
                <div>
                    <div className="micro text-accent">
                        {paid ? "Subscribers journey" : relation === "pending" ? "Request sent" : "Approved followers only"}
                    </div>
                    <p className="mt-1 text-sm text-ink/80">
                        {paid
                            ? "You can see chapter outlines and the first 3 entry titles. Subscribe once for $5 to unlock every entry, progress and all future updates — forever."
                            : relation === "pending"
                                ? `${owner} reviews each request personally. You'll get full access once approved.`
                                : `${owner} shares this journey with people they approve. Send a follow request to see entries and progress.`}
                    </p>
                </div>
            </div>

            {paid ? (
                <Button to={`/journal/${journalId}/subscribe`} className="px-4">Subscribe · $5</Button>
            ) : relation === "not-selected" ? (
                <Button onClick={requestFollow} disabled={busy} className="px-4">Request to follow</Button>
            ) : (
                <span className="micro flex shrink-0 items-center gap-1.5 text-warning">
                    <Clock className="size-3" aria-hidden="true" /> Pending approval
                </span>
            )}
        </div>
    );
}

export default AccessBanner;
