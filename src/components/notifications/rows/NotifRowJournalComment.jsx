import { MessageCircle } from "lucide-react"
import NotifRowFrame from "./NotifRowFrame"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"
import CommentQuote from "./CommentQuote"

const NotifRowJournalComment = ({ n }) => {
    return (
        <NotifRowFrame icon={<MessageCircle className="h-3 w-3" />} label={`Journal · ${n.entryTitle}`} timestamp={n.timestamp} lead={<Avatar p={n.from} />}>
            <UserAndAction p={n.from} action="left a note on your journal entry." />
            <CommentQuote>{n.comment}</CommentQuote>
        </NotifRowFrame>
    )
}

export default NotifRowJournalComment
