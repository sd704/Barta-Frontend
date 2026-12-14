import { Lock, LockOpen } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import VisibilityChange from "./VisibilityChange";
import Button from "../../common/Button";

// journal_access_changed: a visibility change took full access away ("lost", you still follow but only see the teaser) or gave it back ("regained")
const NotifRowAccessChanged = ({ n }) => {
    const regained = n.change.access === "regained";
    return (
        <NotifRowFrame
            icon={regained ? <LockOpen className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
            label={regained ? "Access restored" : "Access changed"} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={regained
                ? <>reopened <span className="font-serif italic text-ink">“{n.journeyTitle}”</span>. You can read every entry again.</>
                : <>moved <span className="font-serif italic text-ink">“{n.journeyTitle}”</span> behind a subscription. You still follow it, but entries are locked.</>} />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <VisibilityChange change={n.change} className="mt-0" />
                {!regained && <Button variant="accent" size="sm">Subscribe to unlock</Button>}
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowAccessChanged
