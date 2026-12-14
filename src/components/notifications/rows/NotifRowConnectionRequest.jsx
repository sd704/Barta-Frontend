import { UserPlus } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";
import Button from "../../common/Button";

const NotifRowConnectionRequest = ({ n }) => {
    return (
        <NotifRowFrame icon={<UserPlus className="h-3 w-3" />} label="Connection request" timestamp={n.timestamp} lead={<Avatar p={n.from} size={48} />}>
            <UserAndAction p={n.from} action={`would like to follow your journeys · ${n.mutuals} mutual`} />
            {n.note && (
                <blockquote className="mt-3 border-l-2 border-divider pl-4 font-serif text-base italic leading-relaxed text-ink/80">
                    “{n.note}”
                </blockquote>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button variant="accent" size="sm">Accept</Button>
                <Button variant="ghost" size="sm">Later</Button>
                <Button variant="ghost" size="sm">View profile</Button>
            </div>
        </NotifRowFrame>
    )
}

export default NotifRowConnectionRequest
