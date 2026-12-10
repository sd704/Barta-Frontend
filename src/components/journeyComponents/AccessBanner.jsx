import { Link } from "react-router-dom";
import { BadgeDollarSign, Lock, Clock } from "lucide-react";

// Shown above the timeline when the viewer has "titles" or "hidden" access
const AccessBanner = ({ slug, relation, owner, requestFollow }) => {
    const paid = relation === "not-subscribed";
    return (
        <div className="mb-10 flex flex-col gap-4 rounded-[10px] border border-dashed border-zinc-400 bg-zinc-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-sm bg-[#18181b] text-[#f4f3f0]">
                    {paid ? <BadgeDollarSign className="size-5" /> : <Lock className="size-5" />}
                </div>
                <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-orange-600">
                        {paid ? "Subscribers journey" : relation === "pending" ? "Request sent" : "Approved followers only"}
                    </div>
                    <p className="mt-1 text-sm text-[#18181b]/80">
                        {paid
                            ? "You can see chapter outlines and the first 3 entry titles. Subscribe once for $5 to unlock every entry, progress and all future updates — forever."
                            : relation === "pending"
                                ? `${owner} reviews each request personally. You'll get full access once approved.`
                                : `${owner} shares this journey with people they approve. Send a follow request to see entries and progress.`}
                    </p>
                </div>
            </div>

            {paid ? (
                <Link to={`/journal/${slug}/subscribe`} className="shrink-0 rounded-sm bg-[#18181b] px-4 py-2 text-center text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Subscribe · $5</Link>
            ) : relation === "not-selected" ? (
                <button type="button" onClick={requestFollow} className="shrink-0 rounded-sm bg-[#18181b] px-4 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Request to follow</button>
            ) : (
                <span className="shrink-0 flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#f5a524]">
                    <Clock className="size-3" /> Pending approval
                </span>
            )}
        </div>
    );
}

export default AccessBanner;
