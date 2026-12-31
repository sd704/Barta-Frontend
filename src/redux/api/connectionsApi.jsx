import baseApi from "./baseApi"
import { DISCOVER, RECEIVED, PENDING, CONNECTED, BLOCKED, CONNECTION_COUNTS, SEARCH_PEOPLE, SEARCH_SUGGESTIONS } from "../../utils/ApiRoutes"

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
        }),
        // Everyone whose name matches q. filter: a tab name, or null for all of them. total comes with the first page only.
        searchPeople: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage) => lastPage.nextCursor
            },
            query: ({ queryArg: { q, filter }, pageParam }) => ({
                ...SEARCH_PEOPLE(),
                params: { username: q, limit: PAGE_LIMIT, ...(filter ? { filter } : {}), ...(pageParam ? { before: pageParam } : {}) }
            }),
            transformResponse: (res) => ({ people: res?.data ?? [], nextCursor: res?.nextCursor ?? null, total: res?.total }),
            providesTags: (result, error, { filter }) => [{ type: 'Connections', id: `SEARCH:${filter ?? 'all'}` }]
        }),
        // Up to 5 full names for the search box
        getNameSuggestions: builder.query({
            query: (q) => ({ ...SEARCH_SUGGESTIONS(), params: { username: q } }),
            transformResponse: (res) => res?.data ?? [],
            providesTags: [{ type: 'Connections', id: 'SUGGESTIONS' }]
        })
    })
})

export const {
    useGetPeopleInfiniteQuery,
    useGetPeopleCountsQuery,
    useSearchPeopleInfiniteQuery,
    useGetNameSuggestionsQuery
} = connectionsApi
export default connectionsApi
