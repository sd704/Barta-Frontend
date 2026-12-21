import baseApi from "./baseApi"
import { GET_COMMENTS, CREATE_COMMENT, GET_REPLIES, CREATE_REPLY, UPDATE_COMMENT, HIDE_COMMENT, DELETE_COMMENT } from "../../utils/ApiRoutes"

const PAGE_LIMIT = 50

// scope: { jid, eid? } -> a journal discussion, or the comments of one entry when eid is set.
// Comments and replies of a scope share one tag, so any change refetches the whole thread.
// The journal and entry are refreshed too, they carry the comment counts.
const scopeKey = ({ jid, eid }) => eid ? `entry:${eid}` : `journal:${jid}`
const scopeTags = (scope) => [
    { type: 'Comments', id: scopeKey(scope) },
    { type: 'Journal', id: scope.jid },
    ...(scope.eid ? [{ type: 'Entry', id: scope.eid }] : [])
]

const commentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Top-level comments, oldest first, each with replyCount
        getComments: builder.query({
            query: ({ jid, eid }) => ({ ...GET_COMMENTS(), params: { ...(eid ? { entryId: eid } : { journalId: jid }), limit: PAGE_LIMIT } }),
            transformResponse: (res) => ({ comments: res?.data ?? [], total: res?.pagination?.total ?? 0, commentsOpen: Boolean(res?.commentsOpen) }),
            providesTags: (result, error, scope) => [{ type: 'Comments', id: scopeKey(scope) }]
        }),
        getReplies: builder.query({
            query: ({ commentId }) => ({ ...GET_REPLIES(commentId), params: { limit: PAGE_LIMIT } }),
            transformResponse: (res) => res?.data ?? [],
            providesTags: (result, error, { scope }) => [{ type: 'Comments', id: scopeKey(scope) }]
        }),
        createComment: builder.mutation({
            query: ({ scope, text }) => ({ ...CREATE_COMMENT(), body: { ...(scope.eid ? { entryId: scope.eid } : { journalId: scope.jid }), text } }),
            invalidatesTags: (result, error, { scope }) => error ? [] : scopeTags(scope)
        }),
        createReply: builder.mutation({
            query: ({ commentId, text }) => ({ ...CREATE_REPLY(commentId), body: { text } }),
            invalidatesTags: (result, error, { scope }) => error ? [] : scopeTags(scope)
        }),
        updateComment: builder.mutation({
            query: ({ commentId, text }) => ({ ...UPDATE_COMMENT(commentId), body: { text } }),
            invalidatesTags: (result, error, { scope }) => error ? [] : [{ type: 'Comments', id: scopeKey(scope) }]
        }),
        // Journal author only
        hideComment: builder.mutation({
            query: ({ commentId, isHidden }) => ({ ...HIDE_COMMENT(commentId), body: { isHidden } }),
            invalidatesTags: (result, error, { scope }) => error ? [] : [{ type: 'Comments', id: scopeKey(scope) }]
        }),
        // Deleting a top-level comment deletes its replies too
        deleteComment: builder.mutation({
            query: ({ commentId }) => DELETE_COMMENT(commentId),
            invalidatesTags: (result, error, { scope }) => error ? [] : scopeTags(scope)
        })
    })
})

export const {
    useGetCommentsQuery,
    useGetRepliesQuery,
    useCreateCommentMutation,
    useCreateReplyMutation,
    useUpdateCommentMutation,
    useHideCommentMutation,
    useDeleteCommentMutation
} = commentApi
export default commentApi
