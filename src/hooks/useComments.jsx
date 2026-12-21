import { useDispatch, useSelector } from "react-redux"
import { commentsChanged } from "../redux/journalSlice"
import { addComment, addReplyComment, editCommentBody, removeComment, countComments } from "../utils/commentEdits"

// scope -> "journal:journalId" or "entry:id:entryId", base -> seed comments for that scope
const useComments = (scope, base) => {
    const dispatch = useDispatch()
    const stored = useSelector(s => s.journal.comments[scope])
    const comments = stored ?? base ?? []

    const commit = (next) => dispatch(commentsChanged({ scope, comments: next }))

    return {
        comments,
        total: countComments(comments),
        post: (body) => commit(addComment(comments, body)),
        reply: (parentId, body) => commit(addReplyComment(comments, parentId, body)),
        edit: (id, body) => commit(editCommentBody(comments, id, body)),
        remove: (id) => commit(removeComment(comments, id)),
    }
}

export default useComments
