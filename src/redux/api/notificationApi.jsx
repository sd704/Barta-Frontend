import baseApi from "./baseApi"
import {
    GET_NOTIFICATIONS, GET_NOTIFICATION_COUNTS, GET_NOTIFICATION_SUMMARY, MARK_NOTIFICATION_READ, MARK_ALL_NOTIFICATIONS_READ
} from "../../utils/ApiRoutes"
import { notificationsRead } from "../cacheHelpers/notificationCacheHelpers"

const PAGE_LIMIT = 20

const LIST = { type: 'Notifications', id: 'LIST' }
const COUNTS = { type: 'Notifications', id: 'COUNTS' }

// Marks rows read in every cached list straight away. A failed request refetches the lists and counts instead of undoing.
const readOptimistically = (read) => async (arg, { dispatch, queryFulfilled }) => {
    dispatch(notificationsRead(read(arg)))
    try {
        await queryFulfilled
    } catch {
        dispatch(baseApi.util.invalidateTags([LIST, COUNTS]))
    }
}

const notificationApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // filter: all | unread | connections | journals | posts | comments. Each page asks for the rows before nextCursor.
        // Rows stay in the API shape: toNotification adapts them when shown, since "32m" / "Today" change with time.
        getNotifications: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage) => lastPage.nextCursor // null when there is nothing more
            },
            query: ({ queryArg: filter, pageParam }) => ({
                ...GET_NOTIFICATIONS(),
                params: { filter, limit: PAGE_LIMIT, ...(pageParam ? { before: pageParam } : {}) }
            }),
            transformResponse: (res) => ({ rows: res?.data ?? [], nextCursor: res?.nextCursor ?? null }),
            providesTags: [LIST]
        }),
        // { all, unread, connections, journals, posts, comments, replies }, each { total, unread }
        getNotificationCounts: builder.query({
            query: () => GET_NOTIFICATION_COUNTS(),
            transformResponse: (res) => res?.data?.counts ?? null,
            providesTags: [COUNTS]
        }),
        // This week, for the sidebar: { weekStart, newConnections: { count, people }, newFollowers, mostActiveJourney, recentReplies }
        getNotificationSummary: builder.query({
            query: () => GET_NOTIFICATION_SUMMARY(),
            transformResponse: (res) => res?.data ?? null,
            providesTags: [{ type: 'Notifications', id: 'SUMMARY' }]
        }),
        markNotificationRead: builder.mutation({
            query: (nid) => MARK_NOTIFICATION_READ(nid),
            onQueryStarted: readOptimistically((nid) => ({ ids: [nid] }))
        }),
        // filter: the same names as the list. "unread" marks every row read.
        markAllNotificationsRead: builder.mutation({
            query: (filter = "all") => ({ ...MARK_ALL_NOTIFICATIONS_READ(), body: { filter } }),
            onQueryStarted: readOptimistically((filter = "all") => ({ all: true, filter }))
        })
    })
})

export const {
    useGetNotificationsInfiniteQuery,
    useGetNotificationCountsQuery,
    useGetNotificationSummaryQuery,
    useMarkNotificationReadMutation,
    useMarkAllNotificationsReadMutation
} = notificationApi
export default notificationApi
