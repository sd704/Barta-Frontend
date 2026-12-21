import { useDispatch, useSelector } from "react-redux"
import { journeySubscribed, followRequested, followRequestCancelled } from "../redux/journalSlice"
import { relationFor, accessFor } from "../utils/journalAccess"

// Access for paid ("subscribed") and approval-only ("selected") journeys
const useJournalAccess = (journey) => {
    const dispatch = useDispatch()
    const journalId = journey.id

    const subscribed = useSelector(s => Boolean(s.journal.subscribed[journalId]))
    const pending = useSelector(s => Boolean(s.journal.pending[journalId]))

    const relation = relationFor(journey, { subscribed, pending })

    return {
        relation,
        access: accessFor(relation),
        subscribe: () => dispatch(journeySubscribed(journalId)),
        requestFollow: () => dispatch(followRequested(journalId)),
        cancelRequest: () => dispatch(followRequestCancelled(journalId)),
    }
}

export default useJournalAccess
