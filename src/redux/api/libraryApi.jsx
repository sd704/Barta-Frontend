import baseApi from "./baseApi"
import { GET_LIBRARY_JOURNALS, GET_LIBRARY_BOOKMARKS } from "../../utils/ApiRoutes"
import { toLibraryJourney, toSavedEntry } from "../../utils/journalAdapters"

const PAGE_LIMIT = 50 // The API sends 10 without a limit, and never more than 50

// Follow and bookmark changes (later) invalidate this tag
const LIBRARY = { type: 'Library', id: 'LIST' }

const libraryApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // status: active | paused | completed | archived. Without a status every followed journal comes back.
        getLibraryJournals: builder.query({
            query: ({ status } = {}) => ({
                ...GET_LIBRARY_JOURNALS(),
                params: { ...(status ? { status } : {}), limit: PAGE_LIMIT }
            }),
            transformResponse: (res) => ({ journeys: (res?.data ?? []).map(toLibraryJourney), total: res?.pagination?.total ?? 0 }),
            providesTags: [LIBRARY]
        }),
        // type: journal | decision | milestone | failure | lesson | launch. Without a type every bookmark comes back.
        getLibraryBookmarks: builder.query({
            query: ({ type } = {}) => ({
                ...GET_LIBRARY_BOOKMARKS(),
                params: { ...(type ? { type } : {}), limit: PAGE_LIMIT }
            }),
            transformResponse: (res) => ({ items: (res?.data ?? []).map(toSavedEntry), total: res?.pagination?.total ?? 0 }),
            providesTags: [LIBRARY]
        })
    })
})

export const {
    useGetLibraryJournalsQuery,
    useGetLibraryBookmarksQuery
} = libraryApi
export default libraryApi
