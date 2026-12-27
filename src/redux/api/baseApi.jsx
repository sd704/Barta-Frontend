import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '../../utils/ApiRoutes'
import { isUnauthorized } from '../../utils/apiError'
import { clearPresence } from '../presenceSlice'
import { sessionExpired } from '../sessionSlice'

const rawBaseQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: 'include'
})

// Every request passes here. A 401 while a user is logged in means the session has expired.
// A wrong password on login, or the first check of a visitor, is also a 401, but then there is no user in the cache.
const baseQuery = async (args, api, extraOptions) => {
    const result = await rawBaseQuery(args, api, extraOptions)

    if (isUnauthorized(result.error)) {
        const { data: user } = baseApi.endpoints.getLoggedInUser.select(undefined)(api.getState())
        if (user?._id) {
            api.dispatch(sessionExpired())
            api.dispatch(baseApi.util.resetApiState()) // The user is asked for again, and ProtectedRoute sends the 401 to login
            api.dispatch(clearPresence())
        }
    }

    return result
}

const baseApi = createApi({
    reducerPath: 'apiData',
    baseQuery,
    tagTypes: ['User', 'Chats', 'Connections', 'Journal', 'Entry', 'Followers', 'Comments', 'Library', 'Notifications'], // tagTypes are used to declare the label types we can use in our API
    endpoints: () => ({}) // We will add endpoints via injectEndpoints in other files
})

export default baseApi
