import { useSelector } from "react-redux"
import { relationFor, accessFor } from "../utils/journalAccess"

// What the reader may open, for paid ("subscribed") and approval-only ("selected") journeys
const useJournalAccess = (journey) => {
    const subscribed = useSelector(s => Boolean(s.journal.subscribed[journey.id]))
    const relation = relationFor(journey, subscribed)

    return { relation, access: accessFor(relation) }
}

export default useJournalAccess
