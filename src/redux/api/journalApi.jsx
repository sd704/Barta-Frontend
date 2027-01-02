import baseApi from "./baseApi"
import {
    GET_MY_JOURNALS, GET_JOURNAL_COUNTS, CREATE_JOURNAL, GET_JOURNAL, UPDATE_JOURNAL, DELETE_JOURNAL, DELETE_CHAPTER,
    CREATE_ENTRY, GET_ENTRY, UPDATE_ENTRY, DELETE_ENTRY, LIKE_ENTRY, UNLIKE_ENTRY, SAVE_ENTRY, UNSAVE_ENTRY, GET_FOLLOWERS, REVIEW_FOLLOWER, APPROVE_ALL_FOLLOWERS, FOLLOW_JOURNAL, UNFOLLOW_JOURNAL
} from "../../utils/ApiRoutes"
import { isNoAnswer } from "../../utils/apiError"
import { toJourney, toEntry, toFollower } from "../../utils/journalAdapters"
import { cursorPages } from "../../utils/cursorPages"

const JOURNAL_PAGE = 12
const FOLLOWER_PAGE = 20

const LIST = { type: 'Journal', id: 'LIST' }

// After a follow or unfollow. A refusal (already following, journal gone) means this page is out of date, so it is loaded again too.
const followTags = (result, error, jid) => isNoAnswer(error) ? []
    : [{ type: 'Journal', id: jid }, { type: 'Followers', id: jid }, { type: 'Library', id: 'LIST' }]

const LIKE = { flag: "liked", count: "likes", apiCount: "likeCount" }
const SAVE = { flag: "saved", count: "bookmarks", apiCount: "bookmarkCount" }

// A like, unlike, bookmark or bookmark removal. on: the state after it.
// The button changes at once, on the entry page and in the journal's timeline. The API's count replaces ours when it answers, and a failure puts it back.
const reaction = (route, { flag, count, apiCount }, on) => ({
    query: ({ eid }) => route(eid),
    onQueryStarted: async ({ jid, eid }, { dispatch, queryFulfilled }) => {
        const change = (recipe) => {
            dispatch(baseApi.util.updateQueryData('getEntry', eid, recipe))
            dispatch(baseApi.util.updateQueryData('getJournal', jid, (journey) => {
                const entry = journey.entries.find(e => e.id === eid)
                if (entry) recipe(entry)
            }))
        }
        const step = on ? 1 : -1

        change((entry) => { entry[flag] = on; entry[count] += step })
        try {
            const { data } = await queryFulfilled
            change((entry) => { entry[flag] = on; entry[count] = data.data[apiCount] })
        } catch {
            change((entry) => { entry[flag] = !on; entry[count] -= step })
        }
    },
    // A refusal (already liked in another tab, entry gone) means this page is out of date, so it is loaded again.
    invalidatesTags: (result, error, { jid, eid }) => {
        if (isNoAnswer(error)) return []
        const library = flag === SAVE.flag ? [{ type: 'Library', id: 'LIST' }] : []
        return error ? [{ type: 'Entry', id: eid }, { type: 'Journal', id: jid }, ...library] : library
    }
})

const journalApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // status: "all" or a journal status. sort: updated | alpha | created | manual. Pinned journals come first.
        getMyJournals: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { status, sort, search }, pageParam }) => ({
                ...GET_MY_JOURNALS(),
                params: { status: status === "all" ? undefined : status, sort, search: search || undefined, limit: JOURNAL_PAGE, before: pageParam ?? undefined }
            }),
            transformResponse: (res) => ({ journeys: (res?.data ?? []).map(toJourney), nextCursor: res?.nextCursor ?? null }),
            providesTags: (result) => [LIST, ...(result?.pages ?? []).flatMap(p => p.journeys).map(j => ({ type: 'Journal', id: j.id }))]
        }),
        // Totals over all of the user's journals: { journals, entries, active }
        getJournalCounts: builder.query({
            query: () => GET_JOURNAL_COUNTS(),
            transformResponse: (res) => res?.data,
            providesTags: [LIST]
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

        // Argument: { jid, eid }
        likeEntry: builder.mutation(reaction(LIKE_ENTRY, LIKE, true)),
        unlikeEntry: builder.mutation(reaction(UNLIKE_ENTRY, LIKE, false)),
        saveEntry: builder.mutation(reaction(SAVE_ENTRY, SAVE, true)),
        unsaveEntry: builder.mutation(reaction(UNSAVE_ENTRY, SAVE, false)),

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
        // pendingCount comes with the first page
        getFollowers: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { jid, status }, pageParam }) => ({
                ...GET_FOLLOWERS(jid),
                params: { status, limit: FOLLOWER_PAGE, before: pageParam ?? undefined }
            }),
            transformResponse: (res) => Array.isArray(res?.data)
                ? { followers: res.data.map(toFollower), pendingCount: res.pendingCount, nextCursor: res.nextCursor ?? null }
                : { followers: null, nextCursor: null },
            providesTags: (result, error, { jid }) => [{ type: 'Followers', id: jid }]
        }),
        // status: "active" approves a request, "rejected" declines it or removes a follower
        reviewFollower: builder.mutation({
            query: ({ jid, uid, status }) => ({ ...REVIEW_FOLLOWER(jid, uid), body: { status } }),
            invalidatesTags: (result, error, { jid }) => error ? [] : [{ type: 'Followers', id: jid }, { type: 'Journal', id: jid }, LIST]
        }),
        // Approves everyone who is waiting
        approveAllFollowers: builder.mutation({
            query: (jid) => APPROVE_ALL_FOLLOWERS(jid),
            invalidatesTags: (result, error, jid) => error ? [] : [{ type: 'Followers', id: jid }, { type: 'Journal', id: jid }, LIST]
        })
    })
})

export const {
    useGetMyJournalsInfiniteQuery,
    useGetJournalCountsQuery,
    useGetJournalQuery,
    useCreateJournalMutation,
    useUpdateJournalMutation,
    useDeleteJournalMutation,
    useDeleteChapterMutation,
    useGetEntryQuery,
    useCreateEntryMutation,
    useUpdateEntryMutation,
    useDeleteEntryMutation,
    useLikeEntryMutation,
    useUnlikeEntryMutation,
    useSaveEntryMutation,
    useUnsaveEntryMutation,
    useFollowJournalMutation,
    useUnfollowJournalMutation,
    useGetFollowersInfiniteQuery,
    useReviewFollowerMutation,
    useApproveAllFollowersMutation
} = journalApi
export default journalApi
