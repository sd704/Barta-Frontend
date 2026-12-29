import { useLikeEntryMutation, useUnlikeEntryMutation, useSaveEntryMutation, useUnsaveEntryMutation } from "../redux/api/journalApi"
import { apiErrorMessage } from "../utils/apiError"

// Like and bookmark of one entry. The mutations update the entry at once, so entry.liked and entry.saved are the button states.
// A click while the last one is still being saved is ignored.
// onError(message): the page shows it in a toast
const useEntryReactions = (entry, onError) => {
    const [likeEntry, { isLoading: isLiking }] = useLikeEntryMutation()
    const [unlikeEntry, { isLoading: isUnliking }] = useUnlikeEntryMutation()
    const [saveEntry, { isLoading: isSaving }] = useSaveEntryMutation()
    const [unsaveEntry, { isLoading: isUnsaving }] = useUnsaveEntryMutation()

    const run = async (mutation, fallback) => {
        try {
            await mutation({ jid: entry.journalId, eid: entry.id }).unwrap()
        } catch (err) {
            onError(apiErrorMessage(err, fallback))
        }
    }

    return {
        toggleLike: () => {
            if (isLiking || isUnliking) return
            run(entry.liked ? unlikeEntry : likeEntry, "Unable to update your like.")
        },
        toggleSave: () => {
            if (isSaving || isUnsaving) return
            run(entry.saved ? unsaveEntry : saveEntry, "Unable to update your bookmark.")
        }
    }
}

export default useEntryReactions
