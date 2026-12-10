import NotifRowCardFirstLine from "./NotifRowCardFirstLine";
import { Lock, LockOpen } from "lucide-react";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import VisibilityChange from "./VisibilityChange";
import CustomButton from "./CustomButton";

// journal_access_changed: a visibility change took full access away ("lost", you still follow but only see the teaser) or gave it back ("regained")
const NotifRowAccessChanged = ({ n }) => {
    const regained = n.change.access === "regained";
    return (
        <div>
            <NotifRowCardFirstLine
                icon={regained ? <LockOpen className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                label={regained ? "Access restored" : "Access changed"} timestamp={n.timestamp} />
            <div className="mt-4 flex items-start gap-4">
                <Avatar p={n.from} />
                <div className="min-w-0 flex-1">
                    <UserAndAction p={n.from} action={regained
                        ? <>reopened <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>. You can read every entry again.</>
                        : <>moved <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span> behind a subscription. You still follow it, but entries are locked.</>} />
                    <VisibilityChange change={n.change} />
                    <div className="mt-4">
                        {regained
                            ? <CustomButton size="sm" variant="secondary" className="rounded-full">Open journal</CustomButton>
                            : <CustomButton size="sm" className="rounded-full bg-orange-600 text-[#FDFAF4] hover:bg-orange-500">Subscribe to unlock</CustomButton>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotifRowAccessChanged
