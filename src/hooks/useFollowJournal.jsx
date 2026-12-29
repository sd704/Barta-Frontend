import { useFollowJournalMutation, useUnfollowJournalMutation } from "../redux/api/journalApi"
import { apiErrorMessage } from "../utils/apiError"

// follow also sends a request, and unfollow also withdraws one. The journal is loaded again after both, which updates the buttons.
// onError(message): the page shows it in a toast
const useFollowJournal = (journalId, onError) => {
    const [followJournal, { isLoading: isFollowing }] = useFollowJournalMutation()
    const [unfollowJournal, { isLoading: isUnfollowing }] = useUnfollowJournalMutation()

    const run = async (mutation, fallback) => {
        try {
            await mutation(journalId).unwrap()
        } catch (err) {
            onError(apiErrorMessage(err, fallback))
        }
    }

    return {
        follow: () => run(followJournal, "Unable to follow this journal."),
        unfollow: () => run(unfollowJournal, "Unable to unfollow this journal."),
        busy: isFollowing || isUnfollowing
    }
}

export default useFollowJournal
