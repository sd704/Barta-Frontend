import baseApi from "./baseApi"
import { DISCOVER, RECEIVED, PENDING, CONNECTED, BLOCKED, CONNECTION_COUNTS } from "../../utils/ApiRoutes"

const PAGE_LIMIT = 20

// Tabs of the People page and their routes
const TAB_ROUTES = { discover: DISCOVER, received: RECEIVED, pending: PENDING, connected: CONNECTED, blocked: BLOCKED }

const connectionsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // tab: discover | received | pending | connected | blocked. In name order. Each page asks for the people after nextCursor.
        getPeople: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage) => lastPage.nextCursor // null when there is nothing more
            },
            query: ({ queryArg: tab, pageParam }) => ({
                ...TAB_ROUTES[tab](),
                params: { limit: PAGE_LIMIT, ...(pageParam ? { before: pageParam } : {}) }
            }),
            transformResponse: (res) => ({ people: res?.data ?? [], nextCursor: res?.nextCursor ?? null }),
            providesTags: (result, error, tab) => [{ type: 'Connections', id: tab.toUpperCase() }]
        }),
        // How many people each tab holds, by tab name
        getPeopleCounts: builder.query({
            query: () => CONNECTION_COUNTS(),
            transformResponse: ({ data }) => ({
                discover: data.feed, received: data.received, pending: data.sent, connected: data.accepted, blocked: data.blocked
            }),
            providesTags: [{ type: 'Connections', id: 'COUNTS' }]
        })
    })
})

export const {
    useGetPeopleInfiniteQuery,
    useGetPeopleCountsQuery
} = connectionsApi
export default connectionsApi
