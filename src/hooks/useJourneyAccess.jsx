import { useDispatch, useSelector } from "react-redux"
import { journeySubscribed, followRequested, followRequestCancelled, followApproved } from "../redux/journalSlice"
import { relationFor, accessFor } from "../utils/journalAccess"

// Access for paid ("subscribed") and approval-only ("selected") journeys
const useJourneyAccess = (journey) => {
    const dispatch = useDispatch()
    const slug = journey.slug

    const subscribed = useSelector(s => Boolean(s.journal.subscribed[slug]))
    const pending = useSelector(s => Boolean(s.journal.pending[slug]))
    const approved = useSelector(s => Boolean(s.journal.approved[slug]))

    const relation = relationFor(journey, { subscribed, pending, approved })

    return {
        relation,
        access: accessFor(relation),
        subscribe: () => dispatch(journeySubscribed(slug)),
        requestFollow: () => dispatch(followRequested(slug)),
        cancelRequest: () => dispatch(followRequestCancelled(slug)),
        approve: () => dispatch(followApproved(slug)),
    }
}

export default useJourneyAccess
