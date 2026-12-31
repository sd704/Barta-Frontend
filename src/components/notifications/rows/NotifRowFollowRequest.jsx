import { useState } from "react";
import { Clock } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import AvatarStack from "./AvatarStack";
import Button from "../../common/Button";
import { useApproveAllFollowersMutation, useReviewFollowerMutation } from "../../../redux/api/journalApi";
import { apiErrorMessage } from "../../../utils/apiError";

// follow_request: grouped row for the journal owner, people asked to follow an approved-only journal.
// One request: Approve answers it. Several: "Approve all" approves everyone waiting. The API then removes the row. Review opens the pending followers.
const NotifRowFollowRequest = ({ n }) => {
    const [reviewFollower, { isLoading: approvingOne }] = useReviewFollowerMutation();
    const [approveAllFollowers, { isLoading: approvingAll }] = useApproveAllFollowersMutation();
    const isLoading = approvingOne || approvingAll;
    const [error, setError] = useState("");
    const first = n.people[0];
    const others = n.totalCount - 1;

    const approve = async () => {
        setError("");
        try {
            await reviewFollower({ jid: n.journalId, uid: first.id, status: "active" }).unwrap();
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to approve this request."));
        }
    };

    const approveAll = async () => {
        setError("");
        try {
            await approveAllFollowers(n.journalId).unwrap();
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to approve these requests."));
        }
    };

    return (
        <NotifRowFrame icon={<Clock className="h-3 w-3" />} label={`Follow request · ${n.journeyTitle}`} timestamp={n.timestamp} lead={<AvatarStack people={n.people} total={n.totalCount} />}>
            <p className="text-base leading-relaxed">
                <span className="font-medium text-ink group-data-unread:text-accent">{first?.fullName ?? "Someone"}</span>
                <span className="text-ink-2">{others > 0 ? ` and ${others} ${others === 1 ? "other" : "others"} ` : " "}asked to follow </span>
                <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>
                <span className="text-ink-2">.</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">Only approved followers can read this journal.</p>
            {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-3">
                {others > 0
                    ? <Button variant="accent" size="sm" onClick={approveAll} disabled={isLoading || !n.journalId}>{isLoading ? "Approving…" : "Approve all"}</Button>
                    : <Button variant="accent" size="sm" onClick={approve} disabled={isLoading || !first}>{isLoading ? "Approving…" : "Approve"}</Button>}
                {n.journalId && <Button variant="ghost" size="sm" to={`/journal/${n.journalId}#followers-pending`} state={{ backTo: "/notification" }}>Review</Button>}
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowFollowRequest
