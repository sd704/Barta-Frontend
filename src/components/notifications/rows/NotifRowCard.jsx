import SoftCard from "../../common/SoftCard"
import cn from "../../../utils/cn"

// Unread rows get the active ChatItem look: orange left edge, and names turn orange via group-data-unread
const NotifRowCard = ({ children, unread, onClick }) => {
    return (
        <SoftCard
            as="article"
            onClick={onClick}
            data-unread={unread || undefined}
            className={cn("group relative overflow-hidden border-l-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift",
                unread ? "border-accent" : "border-transparent")}
        >
            {children}
        </SoftCard>
    )
}

export default NotifRowCard
