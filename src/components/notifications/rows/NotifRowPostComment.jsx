import { MessageCircle } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"
import CommentQuote from "./CommentQuote"

const NotifRowPostComment = ({ n }) => {
    return (
        <NotifRowFrame icon={<MessageCircle className="h-3 w-3" />} label={`Comment · ${n.postTitle}`} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action="left a comment on your journal entry." />
            <CommentQuote>{n.comment}</CommentQuote>
        </NotifRowFrame>
    )
}

export default NotifRowPostComment
