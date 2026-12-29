import baseApi from "./baseApi"
import {
    GET_MY_JOURNALS, CREATE_JOURNAL, GET_JOURNAL, UPDATE_JOURNAL, DELETE_JOURNAL, DELETE_CHAPTER,
    CREATE_ENTRY, GET_ENTRY, UPDATE_ENTRY, DELETE_ENTRY, GET_FOLLOWERS, REVIEW_FOLLOWER, FOLLOW_JOURNAL, UNFOLLOW_JOURNAL
} from "../../utils/ApiRoutes"
import { isNoAnswer } from "../../utils/apiError"
import { toJourney, toEntry, toFollower } from "../../utils/journalAdapters"

const PAGE_LIMIT = 50 // The API sends 10 without a limit, and never more than 50

const LIST = { type: 'Journal', id: 'LIST' }

// After a follow or unfollow. A refusal (already following, journal gone) means this page is out of date, so it is loaded again too.
const followTags = (result, error, jid) => isNoAnswer(error) ? []
    : [{ type: 'Journal', id: jid }, { type: 'Followers', id: jid }, { type: 'Library', id: 'LIST' }]

const journalApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // status: "all" or a journal status. sort: updated | alpha | created | manual
        getMyJournals: builder.query({
            query: ({ status = "all", sort = "updated" } = {}) => ({
                ...GET_MY_JOURNALS(),
                params: { ...(status !== "all" ? { status } : {}), sort, limit: PAGE_LIMIT }
            }),
            transformResponse: (res) => ({ journeys: (res?.data ?? []).map(toJourney), total: res?.pagination?.total ?? 0 }),
            providesTags: (result) => [LIST, ...(result?.journeys ?? []).map(j => ({ type: 'Journal', id: j.id }))]
        }),
        getJournal: builder.query({
            query: (jid) => GET_JOURNAL(jid),
            transformResponse: (res) => toJourney(res.data),
            providesTags: (result, error, jid) => [{ type: 'Journal', id: jid }]
        }),
        createJournal: builder.mutation({
            query: (body) => ({ ...CREATE_JOURNAL(), body }),
            transformResponse: (res) => res?.data,
            invalidatesTags: [LIST]
        }),
        updateJournal: builder.mutation({
            query: ({ jid, ...body }) => ({ ...UPDATE_JOURNAL(jid), body }),
            invalidatesTags: (result, error, { jid }) => error ? [] : [{ type: 'Journal', id: jid }, LIST]
        }),
        // The journal page is left right after, so only the list is refetched
        deleteJournal: builder.mutation({
            query: (jid) => DELETE_JOURNAL(jid),
            invalidatesTags: (result, error) => error ? [] : [LIST]
        }),
        // Deletes the chapter and every entry in it
        deleteChapter: builder.mutation({
            query: ({ jid, cid }) => DELETE_CHAPTER(jid, cid),
            invalidatesTags: (result, error, { jid }) => error ? [] : [{ type: 'Journal', id: jid }, LIST]
        }),

        getEntry: builder.query({
            query: (eid) => GET_ENTRY(eid),
            transformResponse: (res) => toEntry(res.data),
            providesTags: (result, error, eid) => [{ type: 'Entry', id: eid }]
        }),
        createEntry: builder.mutation({
            query: ({ jid, ...body }) => ({ ...CREATE_ENTRY(jid), body }),
            transformResponse: (res) => res?.data,
            invalidatesTags: (result, error, { jid }) => error ? [] : [{ type: 'Journal', id: jid }, LIST]
        }),
        // jid is only used to refresh the journal: counts, chapters and the timeline change with an entry
        updateEntry: builder.mutation({
            // jid is not part of the request body
            query: ({ eid, ...rest }) => ({ ...UPDATE_ENTRY(eid), body: Object.fromEntries(Object.entries(rest).filter(([key]) => key !== "jid")) }),
            invalidatesTags: (result, error, { eid, jid }) => error ? [] : [{ type: 'Entry', id: eid }, { type: 'Journal', id: jid }, LIST]
        }),
        deleteEntry: builder.mutation({
            query: ({ eid }) => DELETE_ENTRY(eid),
            invalidatesTags: (result, error, { jid }) => error ? [] : [{ type: 'Journal', id: jid }, LIST]
        }),

        // Follows, or sends a request when the author approves followers
        followJournal: builder.mutation({
            query: (jid) => FOLLOW_JOURNAL(jid),
            invalidatesTags: followTags
        }),
        // Unfollows, or withdraws a pending request
        unfollowJournal: builder.mutation({
            query: (jid) => UNFOLLOW_JOURNAL(jid),
            invalidatesTags: followTags
        }),
        // status: "active" | "pending" (author only). followers is null when the reader has no full access.
        getFollowers: builder.query({
            query: ({ jid, status }) => ({ ...GET_FOLLOWERS(jid), params: { status, limit: PAGE_LIMIT } }),
            transformResponse: (res) => Array.isArray(res?.data)
                ? { followers: res.data.map(toFollower), total: res.pagination?.total ?? res.data.length, pendingCount: res.pendingCount }
                : { followers: null, total: res?.data?.followerCount ?? 0 },
            providesTags: (result, error, { jid }) => [{ type: 'Followers', id: jid }]
        }),
        // status: "active" approves a request, "rejected" declines it or removes a follower
        reviewFollower: builder.mutation({
            query: ({ jid, uid, status }) => ({ ...REVIEW_FOLLOWER(jid, uid), body: { status } }),
            invalidatesTags: (result, error, { jid }) => error ? [] : [{ type: 'Followers', id: jid }, { type: 'Journal', id: jid }, LIST]
        })
    })
})

export const {
    useGetMyJournalsQuery,
    useGetJournalQuery,
    useCreateJournalMutation,
    useUpdateJournalMutation,
    useDeleteJournalMutation,
    useDeleteChapterMutation,
    useGetEntryQuery,
    useCreateEntryMutation,
    useUpdateEntryMutation,
    useDeleteEntryMutation,
    useFollowJournalMutation,
    useUnfollowJournalMutation,
    useGetFollowersQuery,
    useReviewFollowerMutation
} = journalApi
export default journalApi
