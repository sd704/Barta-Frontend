import { useMemo } from "react"
import { useSelector } from "react-redux"

// Returns the session-edited copy of a journey, or the seed journey if it was never edited
const useEditedJourney = (base) => {
    const edited = useSelector(s => s.journal.journeys[base.slug])
    return edited ?? base
}

// Same as useEditedJourney, for a list of journeys
export const useEditedJourneys = (list) => {
    const edits = useSelector(s => s.journal.journeys)
    const deleted = useSelector(s => s.journal.deleted)
    // Journals the owner deleted this session are dropped from the list
    return useMemo(() => list.filter(j => !deleted[j.slug]).map(j => edits[j.slug] ?? j), [list, edits, deleted])
}

export default useEditedJourney
