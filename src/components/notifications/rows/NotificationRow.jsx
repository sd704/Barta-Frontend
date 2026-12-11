import NotifRowCard from "./NotifRowCard"
import NotifRowConnectionRequest from "./NotifRowConnectionRequest"
import NotifRowConnectionAccepted from "./NotifRowConnectionAccepted"
import NotifRowJournalEntry from "./NotifRowJournalEntry"
import NotifRowPostComment from "./NotifRowPostComment"
import NotifRowCommentReply from "./NotifRowCommentReply"
import NotifRowPostLikes from "./NotifRowPostLikes"
import NotifRowJournalFollowed from "./NotifRowJournalFollowed"
import NotifRowJournalComment from "./NotifRowJournalComment"
import NotifRowMention from "./NotifRowMention"
import NotifRowFollowRequest from "./NotifRowFollowRequest"
import NotifRowFollowApproved from "./NotifRowFollowApproved"
import NotifRowFollowApprovedSummary from "./NotifRowFollowApprovedSummary"
import NotifRowFollowRemoved from "./NotifRowFollowRemoved"
import NotifRowAccessChanged from "./NotifRowAccessChanged"
import NotifRowJournalDeleted from "./NotifRowJournalDeleted"
import NotifRowJournalCreated from "./NotifRowJournalCreated"
import NotifRowJournalCompleted from "./NotifRowJournalCompleted"

const NotificationRow = ({ n, onRead, }) => {
    return (
        <NotifRowCard unread={n.unread} onClick={() => n.unread && onRead(n.id)}>
            {n.type === "connection_request" && <NotifRowConnectionRequest n={n} />}
            {n.type === "connection_accepted" && <NotifRowConnectionAccepted n={n} />}
            {n.type === "journey_entry" && <NotifRowJournalEntry n={n} />}
            {n.type === "post_comment" && <NotifRowPostComment n={n} />}
            {n.type === "comment_reply" && <NotifRowCommentReply n={n} />}
            {n.type === "post_likes" && <NotifRowPostLikes n={n} />}
            {n.type === "journey_followed" && <NotifRowJournalFollowed n={n} />}
            {n.type === "journal_comment" && <NotifRowJournalComment n={n} />}
            {n.type === "mention" && <NotifRowMention n={n} />}
            {n.type === "follow_request" && <NotifRowFollowRequest n={n} />}
            {n.type === "follow_approved" && <NotifRowFollowApproved n={n} />}
            {n.type === "follow_approved_summary" && <NotifRowFollowApprovedSummary n={n} />}
            {n.type === "follow_removed" && <NotifRowFollowRemoved n={n} />}
            {n.type === "journal_access_changed" && <NotifRowAccessChanged n={n} />}
            {n.type === "journal_deleted" && <NotifRowJournalDeleted n={n} />}
            {n.type === "journal_created" && <NotifRowJournalCreated n={n} />}
            {n.type === "journey_completed" && <NotifRowJournalCompleted n={n} />}
        </NotifRowCard>
    )
}

export default NotificationRow