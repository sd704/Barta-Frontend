import { createSlice } from "@reduxjs/toolkit"

// Demo session state for journals. Seed data in mockData/journals.js is never changed,
// edited copies live here and override the seed by slug / comment scope.
const journalSlice = createSlice({
    name: 'journal',
    initialState: {
        journeys: {}, // { [slug]: editedJourney }
        comments: {}, // { [scope]: comments[] } scope -> "journal:slug" or "entry:slug:entryId"
        subscribed: {}, // { [slug]: true }
        pending: {}, // { [slug]: true } follow request sent
        approved: {}, // { [slug]: true } follow request approved
        deleted: {}, // { [slug]: true } journals the owner deleted this session
        approvedFollowers: {}, // { [slug]: [name, ...] } pending followers the owner approved this session, newest first
    },
    reducers: {
        followerApproved: (state, action) => {
            const { slug, name } = action.payload
            const list = state.approvedFollowers[slug] ?? []
            if (!list.includes(name)) state.approvedFollowers[slug] = [name, ...list]
        },
        journeyDeleted: (state, action) => {
            const slug = action.payload
            state.deleted[slug] = true
            delete state.journeys[slug]
        },
        journeySaved: (state, action) => {
            state.journeys[action.payload.slug] = action.payload
        },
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
        },
        followApproved: (state, action) => {
            delete state.pending[action.payload]
            state.approved[action.payload] = true
        }
    }
})

export const { followerApproved, journeyDeleted, journeySaved, commentsChanged, journeySubscribed, followRequested, followRequestCancelled, followApproved } = journalSlice.actions
export default journalSlice.reducer
