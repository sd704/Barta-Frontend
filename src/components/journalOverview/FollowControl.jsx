import { Link } from "react-router-dom";
import { Heart, Check, BadgeDollarSign, UserCheck, Clock } from "lucide-react";

const base = "inline-flex items-center gap-2 rounded-sm py-2 pl-2 pr-3 text-sm font-medium transition-colors";

// Follow button for other people's journeys, changes with the access relation
const FollowControl = ({ slug, relation, following, setFollowing, requestFollow, cancelRequest, approve }) => {

    if (relation === "not-subscribed")
        return (
            <Link to={`/journal/${slug}/subscribe`} className={`${base} bg-orange-600 text-white hover:bg-orange-700`}>
                <BadgeDollarSign className="size-4" strokeWidth={2.25} /> Subscribe · $5
            </Link>
        );

    if (relation === "subscribed" || relation === "approved")
        return (
            <span className={`${base} bg-zinc-200 border border-zinc-400 text-zinc-600`}>
                <Check className="size-4 text-green-600" strokeWidth={2.25} /> {relation === "subscribed" ? "Subscribed" : "Approved"} · Following
            </span>
        );

    if (relation === "not-selected")
        return (
            <button type="button" onClick={requestFollow} className={`${base} bg-[#18181b] text-[#f4f3f0] hover:bg-[#18181b]/90`}>
                <UserCheck className="size-4" strokeWidth={2.25} /> Request to follow
            </button>
        );

    if (relation === "pending")
        return (
            <span className="inline-flex items-center gap-2">
                <button type="button" onClick={cancelRequest} title="Cancel request" className={`${base} bg-zinc-100 border border-zinc-300 hover:border-zinc-500 text-[#71717a]`}>
                    <Clock className="size-4 text-[#f5a524]" strokeWidth={2.25} /> Pending approval
                </button>
                {/* Demo only: simulates the author approving the request */}
                <button type="button" onClick={approve}
                    className="rounded-sm border border-dashed border-zinc-400 px-2 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] hover:text-[#18181b] hover:border-zinc-600 transition-colors">
                    Demo: author approves
                </button>
            </span>
        );

    return (
        <button type="button" onClick={() => setFollowing((f) => !f)}
            className={`group ${base} ${following ? "bg-orange-600 text-white border border-orange-600" : "bg-zinc-100 border border-zinc-300 hover:border-orange-600"}`}>
            <Heart className={`size-4 ${!following ? "group-hover:fill-orange-600 group-hover:stroke-orange-600" : ""}`} strokeWidth={2.25} fill={following ? "currentColor" : "none"} />
            {following ? "Following" : "Follow Journey"}
        </button>
    );
}

export default FollowControl;
