import { Quote } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"

const NotifRowMention = ({ n }) => {
    return (
        <NotifRowFrame icon={<Quote className="h-3 w-3" />} label={`Mention · ${n.where}`} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action="mentioned you." />
            <blockquote className="mt-3 border-l-2 border-orange-600 pl-4 font-serif text-[16px] italic leading-relaxed text-[#201914]/85">
                {n.excerpt}
            </blockquote>
        </NotifRowFrame>
    )
}

export default NotifRowMention
