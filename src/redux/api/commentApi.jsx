import baseApi from "./baseApi"
import { GET_COMMENTS, CREATE_COMMENT, GET_REPLIES, CREATE_REPLY, UPDATE_COMMENT, HIDE_COMMENT, DELETE_COMMENT } from "../../utils/ApiRoutes"
import { cursorPages } from "../../utils/cursorPages"

const PAGE_LIMIT = 10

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
        // Top-level comments, oldest first, each with replyCount. The first page also has the totals.
        getComments: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { jid, eid }, pageParam }) => ({
                ...GET_COMMENTS(),
                params: { ...(eid ? { entryId: eid } : { journalId: jid }), limit: PAGE_LIMIT, before: pageParam ?? undefined }
            }),
            transformResponse: (res) => ({
                comments: res?.data ?? [], total: res?.total, totalReplies: res?.totalReplies,
                commentsOpen: Boolean(res?.commentsOpen), nextCursor: res?.nextCursor ?? null
            }),
            providesTags: (result, error, scope) => [{ type: 'Comments', id: scopeKey(scope) }]
        }),
        getReplies: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { commentId }, pageParam }) => ({ ...GET_REPLIES(commentId), params: { limit: PAGE_LIMIT, before: pageParam ?? undefined } }),
            transformResponse: (res) => ({ replies: res?.data ?? [], nextCursor: res?.nextCursor ?? null }),
            providesTags: (result, error, { scope }) => [{ type: 'Comments', id: scopeKey(scope) }]
        }),
        // Both creates give the new comment back
        createComment: builder.mutation({
            query: ({ scope, text }) => ({ ...CREATE_COMMENT(), body: { ...(scope.eid ? { entryId: scope.eid } : { journalId: scope.jid }), text } }),
            transformResponse: (res) => res?.data,
            invalidatesTags: (result, error, { scope }) => error ? [] : scopeTags(scope)
        }),
        createReply: builder.mutation({
            query: ({ commentId, text }) => ({ ...CREATE_REPLY(commentId), body: { text } }),
            transformResponse: (res) => res?.data,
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
    useGetCommentsInfiniteQuery,
    useGetRepliesInfiniteQuery,
    useCreateCommentMutation,
    useCreateReplyMutation,
    useUpdateCommentMutation,
    useHideCommentMutation,
    useDeleteCommentMutation
} = commentApi
export default commentApi
