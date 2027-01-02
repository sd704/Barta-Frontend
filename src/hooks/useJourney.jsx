import { useMemo } from "react"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import { useGetJournalQuery, useGetMyJournalsInfiniteQuery } from "../redux/api/journalApi"
import { withViewer } from "../utils/journalAdapters"

// One journal as the logged-in user may see it, with owner / by set for that user
const useJourney = (jid) => {
    const { data: me } = useGetLoggedInUserQuery()
    const { data, isLoading, isFetching, error } = useGetJournalQuery(jid)
    const journey = useMemo(() => withViewer(data, me), [data, me])
    return { journey, isLoading: isLoading || !me, isFetching, error }
}

// The logged-in user's own journals, a page at a time. args: { status, sort, search }
// journeys holds every page loaded so far; the rest is the infinite query's own result (hasNextPage, fetchNextPage, ...)
export const useMyJournals = (args) => {
    const { data: me } = useGetLoggedInUserQuery()
    const list = useGetMyJournalsInfiniteQuery(args)
    const journeys = useMemo(() => (list.data?.pages ?? []).flatMap(p => p.journeys).map(j => withViewer(j, me)), [list.data, me])
    return { ...list, journeys, isLoading: list.isLoading || !me }
}

export default useJourney
