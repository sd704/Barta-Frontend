import baseApi from "./baseApi"
import { CONNECT, IGNORE, ACCEPT, REJECT, WITHDRAW, REMOVE, BLOCK, UNBLOCK } from "../../utils/ApiRoutes"
import { personLeftTabs } from "../cacheHelpers/peopleCacheHelpers"

const tabTags = (tabs) => tabs.map(tab => ({ type: 'Connections', id: tab.toUpperCase() }))

// One action on a person (argument: their id). leaves: the People tabs they can be on now. joins: the tabs they can be on afterwards.
// The person is taken out of the first at once, and the second load again when they are opened.
// A failed action usually means the list was out of date, so then both load again.
const personAction = (route, { leaves, joins }) => ({
    query: (uid) => route(uid),
    transformResponse: (res) => res?.data ?? {},
    onQueryStarted: async (uid, { dispatch, queryFulfilled }) => {
        try {
            await queryFulfilled
            dispatch(personLeftTabs(uid, leaves))
        } catch {
            // The button that was pressed shows the error
        }
    },
    invalidatesTags: (result, error, uid) => [
        ...tabTags(error ? [...leaves, ...joins] : joins),
        { type: 'Connections', id: 'COUNTS' },
        { type: 'User', id: uid }
    ]
})

const requestsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        connect: builder.mutation(personAction(CONNECT, { leaves: ['discover'], joins: ['pending'] })),
        ignore: builder.mutation(personAction(IGNORE, { leaves: ['discover'], joins: [] })),
        accept: builder.mutation(personAction(ACCEPT, { leaves: ['received'], joins: ['connected'] })),
        reject: builder.mutation(personAction(REJECT, { leaves: ['received'], joins: ['discover'] })),
        withdraw: builder.mutation(personAction(WITHDRAW, { leaves: ['pending'], joins: ['discover'] })),
        remove: builder.mutation(personAction(REMOVE, { leaves: ['connected'], joins: ['discover'] })),
        // A block can come from any tab, and lifting it puts the person back where they were
        block: builder.mutation(personAction(BLOCK, { leaves: ['discover', 'received', 'pending', 'connected'], joins: ['blocked'] })),
        unblock: builder.mutation(personAction(UNBLOCK, { leaves: ['blocked'], joins: ['discover', 'received', 'pending', 'connected'] }))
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
