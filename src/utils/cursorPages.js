// Paging of the API's cursor lists, for builder.infiniteQuery: each page asks for what comes after nextCursor.
// The query sends pageParam as "before", and transformResponse keeps nextCursor.
export const cursorPages = {
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCursor // null when there is nothing more
}
