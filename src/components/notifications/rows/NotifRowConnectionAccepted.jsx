import { Users } from "lucide-react";
import NotifRowFrame from "./NotifRowFrame";
import Avatar from "./Avatar";
import UserAndAction from "./UserAndAction";

const NotifRowConnectionAccepted = ({ n }) => {
    return (
        <NotifRowFrame icon={<Users className="h-3 w-3" />} label="Now connected" timestamp={n.timestamp} lead={<Avatar p={n.from} />} center>
            <UserAndAction p={n.from} action="accepted your connection. Say hello when you have a moment." />
        </NotifRowFrame>
    )
}

export default NotifRowConnectionAccepted
