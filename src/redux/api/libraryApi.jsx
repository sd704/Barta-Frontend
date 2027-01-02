import baseApi from "./baseApi"
import { GET_LIBRARY_JOURNALS, GET_LIBRARY_BOOKMARKS, GET_LIBRARY_COUNTS } from "../../utils/ApiRoutes"
import { toLibraryJourney, toSavedEntry, toFolder } from "../../utils/journalAdapters"
import { cursorPages } from "../../utils/cursorPages"

const PAGE_LIMIT = 12

// Follow and bookmark changes invalidate this tag
const LIBRARY = { type: 'Library', id: 'LIST' }

// status, type and search are left out when they do not narrow the list. total comes with the first page.
const pageOf = (toItem) => (res) => ({ items: (res?.data ?? []).map(toItem), total: res?.total, nextCursor: res?.nextCursor ?? null })

const libraryApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // status: all | active | paused | completed | archived. sort: active | created | alpha
        getLibraryJournals: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { status, sort, search }, pageParam }) => ({
                ...GET_LIBRARY_JOURNALS(),
                params: { status: status === "all" ? undefined : status, sort, search: search || undefined, limit: PAGE_LIMIT, before: pageParam ?? undefined }
            }),
            transformResponse: pageOf(toLibraryJourney),
            providesTags: [LIBRARY]
        }),
        // type: all | journal | decision | milestone | failure | lesson | launch. sort: newest | oldest | alpha
        getLibraryBookmarks: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { type, sort, search }, pageParam }) => ({
                ...GET_LIBRARY_BOOKMARKS(),
                params: { type: type === "all" ? undefined : type, sort, search: search || undefined, limit: PAGE_LIMIT, before: pageParam ?? undefined }
            }),
            transformResponse: pageOf(toSavedEntry),
            providesTags: [LIBRARY]
        }),
        // The bookmarks as one folder per journal, in title order. total counts the bookmarks, not the folders.
        getBookmarkFolders: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { type, search }, pageParam }) => ({
                ...GET_LIBRARY_BOOKMARKS(),
                params: { groupBy: "journal", type: type === "all" ? undefined : type, search: search || undefined, limit: PAGE_LIMIT, before: pageParam ?? undefined }
            }),
            transformResponse: pageOf(toFolder),
            providesTags: [LIBRARY]
        }),
        // What a folder holds after its newest ones. from: the folder's own cursor.
        getFolderEntries: builder.infiniteQuery({
            infiniteQueryOptions: cursorPages,
            query: ({ queryArg: { journalId, type, search, from }, pageParam }) => ({
                ...GET_LIBRARY_BOOKMARKS(),
                params: { journalId, type: type === "all" ? undefined : type, search: search || undefined, limit: PAGE_LIMIT, before: pageParam ?? from }
            }),
            transformResponse: pageOf(toSavedEntry),
            providesTags: [LIBRARY]
        }),
        // Everything followed and saved that the reader can open: { journals, bookmarks }
        getLibraryCounts: builder.query({
            query: () => GET_LIBRARY_COUNTS(),
            transformResponse: (res) => res?.data,
            providesTags: [LIBRARY]
        })
    })
})

export const {
    useGetLibraryJournalsInfiniteQuery,
    useGetLibraryBookmarksInfiniteQuery,
    useGetBookmarkFoldersInfiniteQuery,
    useGetFolderEntriesInfiniteQuery,
    useGetLibraryCountsQuery
} = libraryApi
export default libraryApi
