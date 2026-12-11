import { Lock, LockOpen } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import VisibilityChange from "./VisibilityChange";
import CustomButton from "./CustomButton";

// journal_access_changed: a visibility change took full access away ("lost", you still follow but only see the teaser) or gave it back ("regained")
const NotifRowAccessChanged = ({ n }) => {
    const regained = n.change.access === "regained";
    return (
        <NotifRowFrame
            icon={regained ? <LockOpen className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
            label={regained ? "Access restored" : "Access changed"} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={regained
                ? <>reopened <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>. You can read every entry again.</>
                : <>moved <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span> behind a subscription. You still follow it, but entries are locked.</>} />
            <VisibilityChange change={n.change} />
            <div className="mt-4">
                {regained
                    ? <CustomButton size="sm" variant="secondary" className="rounded-full">Open journal</CustomButton>
                    : <CustomButton size="sm" className="rounded-full">Subscribe to unlock</CustomButton>}
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowAccessChanged
