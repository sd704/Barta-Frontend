import { MessageCircle } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"
import CommentQuote from "./CommentQuote"

const NotifRowPostComment = ({ n }) => {
    return (
        <NotifRowFrame icon={<MessageCircle className="h-3 w-3" />} label={`Comment · ${n.postTitle}`} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action="commented on your post." />
            <CommentQuote>{n.comment}</CommentQuote>
        </NotifRowFrame>
    )
}

export default NotifRowPostComment
