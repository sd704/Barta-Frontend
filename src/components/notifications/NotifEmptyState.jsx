import { Bell } from "lucide-react";
import EmptyState from "../common/EmptyState";

const NotifEmptyState = () => {
    return (
        <EmptyState
            icon={Bell}
            title="Nothing waiting for you"
            message="When someone responds to a journey, post, or journal entry, you'll find it here — in its own time."
        />
    );
}

export default NotifEmptyState
