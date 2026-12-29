import { useMemo } from "react"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import { useGetJournalQuery, useGetMyJournalsQuery } from "../redux/api/journalApi"
import { withViewer } from "../utils/journalAdapters"

// One journal as the logged-in user may see it, with owner / by set for that user
const useJourney = (jid) => {
    const { data: me } = useGetLoggedInUserQuery()
    const { data, isLoading, isFetching, error } = useGetJournalQuery(jid)
    const journey = useMemo(() => withViewer(data, me), [data, me])
    return { journey, isLoading: isLoading || !me, isFetching, error }
}

// The logged-in user's own journals. args: { status, sort }
export const useMyJournals = (args) => {
    const { data: me } = useGetLoggedInUserQuery()
    const { data, isLoading, isFetching, error } = useGetMyJournalsQuery(args)
    const journeys = useMemo(() => (data?.journeys ?? []).map(j => withViewer(j, me)), [data, me])
    return { journeys, total: data?.total ?? 0, isLoading: isLoading || !me, isFetching, error }
}

export default useJourney
