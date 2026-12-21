import { createSlice } from "@reduxjs/toolkit"

// Demo session state for the journal parts not wired to the API yet:
// Feed comments on mockData entries, the subscribe checkout, and follow requests.
const journalSlice = createSlice({
    name: 'journal',
    initialState: {
        comments: {}, // { [scope]: comments[] } scope -> "entry:id:entryId" (Feed)
        subscribed: {}, // { [journalId]: true }
        pending: {}, // { [journalId]: true } follow request sent
    },
    reducers: {
        commentsChanged: (state, action) => {
            const { scope, comments } = action.payload
            state.comments[scope] = comments
        },
        journeySubscribed: (state, action) => {
            state.subscribed[action.payload] = true
        },
        followRequested: (state, action) => {
            state.pending[action.payload] = true
        },
        followRequestCancelled: (state, action) => {
            delete state.pending[action.payload]
        }
    }
})

export const { commentsChanged, journeySubscribed, followRequested, followRequestCancelled } = journalSlice.actions
export default journalSlice.reducer
