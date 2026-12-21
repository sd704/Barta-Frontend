import { useState } from "react";
import { Check, UserPlus } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import Button from "../../common/Button";
import { useAcceptMutation } from "../../../redux/api/requestsApi";
import { apiErrorMessage } from "../../../utils/apiError";

// Accept answers the request. The API then marks the row accepted and pushes it again, which swaps the buttons for "Connected".
// "Later" stays inert, and mutuals / note are not sent by the API yet (item 12).
const NotifRowConnectionRequest = ({ n }) => {
    const [accept, { isLoading }] = useAcceptMutation();
    const [error, setError] = useState("");

    const onAccept = async () => {
        setError("");
        try {
            await accept(n.from.id).unwrap();
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to accept this request."));
        }
    };

    return (
        <NotifRowFrame icon={<UserPlus className="h-3 w-3" />} label="Connection request" timestamp={n.timestamp} lead={<Avatar p={n.from} size={48} />}>
            <UserAndAction p={n.from} action={`sent you a connection request${n.mutuals ? ` · ${n.mutuals} mutual` : ""}`} />
            {n.note && (
                <blockquote className="mt-3 border-l-2 border-divider pl-4 font-serif text-base italic leading-relaxed text-ink/80">
                    “{n.note}”
                </blockquote>
            )}
            {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-3">
                {n.accepted
                    ? <span className="micro inline-flex items-center gap-1.5 tracking-widest text-accent"><Check className="size-3" aria-hidden="true" /> Connected</span>
                    : <>
                        <Button variant="accent" size="sm" onClick={onAccept} disabled={isLoading}>{isLoading ? "Accepting…" : "Accept"}</Button>
                        <Button variant="ghost" size="sm">Later</Button>
                    </>}
                {n.from.id && <Button variant="ghost" size="sm" to={`/people/${n.from.id}`}>View profile</Button>}
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowConnectionRequest
