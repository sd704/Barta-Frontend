import baseApi from "./baseApi"
import { CONNECT, IGNORE, ACCEPT, REJECT, WITHDRAW, REMOVE, BLOCK, UNBLOCK } from "../../utils/ApiRoutes"
import { personLeftTabs, searchPersonChanged } from "../cacheHelpers/peopleCacheHelpers"

const tabTags = (tabs) => tabs.map(tab => ({ type: 'Connections', id: tab.toUpperCase() }))
const searchTags = (filters) => filters.map(filter => ({ type: 'Connections', id: `SEARCH:${filter}` }))

const ALL_SEARCHES = ['all', 'discover', 'received', 'pending', 'connected', 'blocked']

// One action on a person (argument: their id). leaves: the People tabs they can be on now. joins: the tabs they can be on afterwards.
// The person is taken out of the first at once, and the second load again when they are opened.
// A failed action usually means the list was out of date, so then both load again.
// change(myUid): the new connectionData, for the cards in search results.
// reload: more searches to load again, when the card needs details that only the server has.
const personAction = (route, { leaves, joins, change, reload = [] }) => ({
    query: (uid) => route(uid),
    transformResponse: (res) => res?.data ?? {},
    onQueryStarted: async (uid, { dispatch, queryFulfilled }) => {
        try {
            await queryFulfilled
            dispatch(personLeftTabs(uid, leaves))
            dispatch(searchPersonChanged(uid, change))
        } catch {
            // The button that was pressed shows the error
        }
    },
    invalidatesTags: (result, error, uid) => [
        ...tabTags(error ? [...leaves, ...joins] : joins),
        ...searchTags(error ? ALL_SEARCHES : [...joins, ...reload]),
        { type: 'Connections', id: 'COUNTS' },
        { type: 'User', id: uid }
    ]
})

const noRequest = () => ({ status: null, senderId: null })

const requestsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        connect: builder.mutation(personAction(CONNECT, {
            leaves: ['discover'], joins: ['pending'], change: (myUid) => ({ status: 'interested', senderId: myUid })
        })),
        ignore: builder.mutation(personAction(IGNORE, {
            leaves: ['discover'], joins: [], change: (myUid) => ({ status: 'ignored', senderId: myUid })
        })),
        accept: builder.mutation(personAction(ACCEPT, { leaves: ['received'], joins: ['connected'], change: () => ({ status: 'accepted' }) })),
        reject: builder.mutation(personAction(REJECT, { leaves: ['received'], joins: ['discover'], change: noRequest })),
        withdraw: builder.mutation(personAction(WITHDRAW, { leaves: ['pending'], joins: ['discover'], change: noRequest })),
        remove: builder.mutation(personAction(REMOVE, { leaves: ['connected'], joins: ['discover'], change: noRequest })),
        // A block can come from any tab, and lifting it puts the person back where they were
        block: builder.mutation(personAction(BLOCK, {
            leaves: ['discover', 'received', 'pending', 'connected'], joins: ['blocked'], change: () => ({ blockedByMe: true }),
            reload: ['SUGGESTIONS']
        })),
        unblock: builder.mutation(personAction(UNBLOCK, {
            leaves: ['blocked'], joins: ['discover', 'received', 'pending', 'connected'], change: () => ({ blockedByMe: false }),
            reload: ['all', 'SUGGESTIONS']
        }))
    })
})

export const {
    useConnectMutation,
    useIgnoreMutation,
    useAcceptMutation,
    useRejectMutation,
    useWithdrawMutation,
    useRemoveMutation,
    useBlockMutation,
    useUnblockMutation
} = requestsApi
export default requestsApi
