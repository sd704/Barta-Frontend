import { createSlice } from "@reduxjs/toolkit"

// Demo session state for the journal parts not wired to the API yet:
// Feed comments on mockData entries, and the subscribe checkout.
const journalSlice = createSlice({
    name: 'journal',
    initialState: {
        comments: {}, // { [scope]: comments[] } scope -> "entry:id:entryId" (Feed)
        subscribed: {}, // { [journalId]: true }
    },
    reducers: {
        commentsChanged: (state, action) => {
            const { scope, comments } = action.payload
            state.comments[scope] = comments
        },
        journeySubscribed: (state, action) => {
            state.subscribed[action.payload] = true
        }
    }
})

export const { commentsChanged, journeySubscribed } = journalSlice.actions
export default journalSlice.reducer
