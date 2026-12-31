import baseApi from "./baseApi"
import { GET_USER, LOGIN, SIGNUP, GET_USER_BY_ID, UPDATE_USER, LOGOUT, DELETE_USER } from "../../utils/ApiRoutes"
import { clearPresence } from "../presenceSlice"
import { sessionStarted } from "../sessionSlice"
import { getSocket } from "../../utils/socket"

const transformResData = (res) => res?.data ?? null

const syncLoggedInUser = async (dispatch, queryFulfilled) => {
    try {
        const { data: user } = await queryFulfilled
        dispatch(sessionStarted())
        dispatch(baseApi.util.upsertQueryData('getLoggedInUser', undefined, user))
    } catch (err) { }
}

// On logout and account deletion the server closes every socket of the session. This tab closes its own first,
// so it does not treat that as a lost session. Returns a function that opens it again when the request failed.
const closeOwnSocket = () => {
    const socket = getSocket()
    const wasOpen = socket.active
    socket.disconnect()
    return () => { if (wasOpen) socket.connect() }
}

const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getLoggedInUser: builder.query({
            query: () => GET_USER(),
            transformResponse: transformResData,
            providesTags: ['User']
        }),
        login: builder.mutation({
            query: (body) => ({ ...LOGIN(), body }),
            transformResponse: transformResData,
            async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
                await syncLoggedInUser(dispatch, queryFulfilled)
            }
        }),
        signup: builder.mutation({
            query: (body) => ({ ...SIGNUP(), body }),
            transformResponse: transformResData,
            async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
                await syncLoggedInUser(dispatch, queryFulfilled)
            }
        }),
        getUserById: builder.query({
            query: (uid) => GET_USER_BY_ID(uid),
            transformResponse: transformResData,
            providesTags: (result, error, uid) => [{ type: 'User', id: uid }]
        }),
        updateUser: builder.mutation({
            query: (body) => ({ ...UPDATE_USER(), body }),
            transformResponse: (res) => res?.updatedFields,
            // invalidatesTags: ['User'],
            async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
                try {
                    const { data: updatedFields } = await queryFulfilled
                    if (!updatedFields) return

                    // We could use invalidatesTags, that will refetch
                    // But we have the changes, so better merge and avoid api call

                    dispatch(baseApi.util.updateQueryData('getLoggedInUser', undefined, (draft) => {
                        Object.assign(draft, updatedFields) // fullName is included when first or last name changed
                    }))
                } catch (err) { }
            }
        }),
        // The switch moves at once, and goes back if saving fails
        setNotificationToasts: builder.mutation({
            query: (notificationToasts) => ({ ...UPDATE_USER(), body: { notificationToasts } }),
            async onQueryStarted(on, { dispatch, queryFulfilled }) {
                const patch = dispatch(baseApi.util.updateQueryData('getLoggedInUser', undefined, (draft) => { draft.notificationToasts = on }))
                try {
                    await queryFulfilled
                } catch ({ error }) {
                    if (error?.status !== 400) patch.undo() // 400: it already has this value, set from another tab
                }
            }
        }),
        logout: builder.mutation({
            query: () => LOGOUT(),
            async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
                const reopenSocket = closeOwnSocket()
                try {
                    await queryFulfilled
                    dispatch(baseApi.util.resetApiState()) // clears all RTK cache
                    dispatch(clearPresence())
                } catch { reopenSocket() }
            }
        }),
        // No cache reset here: the delete page shows an "Account deleted" screen first and clears the session when the user leaves it
        deleteAccount: builder.mutation({
            query: () => DELETE_USER(),
            async onQueryStarted(_arg, { queryFulfilled }) {
                const reopenSocket = closeOwnSocket()
                try {
                    await queryFulfilled
                } catch { reopenSocket() }
            }
        })
    })
})

export const {
    useGetLoggedInUserQuery,
    useLoginMutation,
    useSignupMutation,
    useGetUserByIdQuery,
    useUpdateUserMutation,
    useSetNotificationToastsMutation,
    useLogoutMutation,
    useDeleteAccountMutation
} = userApi
export default userApi


// onQueryStarted is a lifecycle hook that runs when mutation is initiated. It allows us to perform side effects, such as updating the cache or dispatching actions.
// thats why we "await queryFulfilled" to ensure that the mutation has completed before we update the cache
// We did not use invalidateTags because if we invalidated the cache, it would trigger a refetch of the user data, which is unnecessary

// upsertQueryData is used to replace cache
// updateQueryData is used to update cache