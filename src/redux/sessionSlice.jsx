import { createSlice } from "@reduxjs/toolkit"

// expired: the API refused a user who was logged in. ProtectedRoute then goes to login instead of the landing page
const sessionSlice = createSlice({
    name: 'session',
    initialState: { expired: false },
    reducers: {
        sessionStarted: (state) => { state.expired = false },
        sessionExpired: (state) => { state.expired = true }
    }
})

export const { sessionStarted, sessionExpired } = sessionSlice.actions
export default sessionSlice.reducer
