import { MessageCircle } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"
import CommentQuote from "./CommentQuote"

const NotifRowCommentReply = ({ n }) => {
    return (
        <NotifRowFrame icon={<MessageCircle className="h-3 w-3" />} label="Reply" timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action={`replied to ${n.context}.`} />
            <CommentQuote>{n.reply}</CommentQuote>
        </NotifRowFrame>
    )
}

export default NotifRowCommentReply
