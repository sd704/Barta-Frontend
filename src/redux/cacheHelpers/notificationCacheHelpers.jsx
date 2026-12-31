import baseApi from "../api/baseApi"
import { matchesFilter } from "../../utils/notificationAdapters"

const COUNTS = { type: 'Notifications', id: 'COUNTS' }
const SUMMARY = { type: 'Notifications', id: 'SUMMARY' }
const ACCESS_TYPES = ["follow_approved", "follow_removed", "journal_access_changed"]

// Runs recipe(draft, filter) on every cached notification list ("all", "unread", "journals"...).
// draft is the infinite query cache: { pages: [{ rows, nextCursor }], pageParams }
const eachList = (dispatch, getState, recipe) => {
    const filters = baseApi.util.selectCachedArgsForQuery(getState(), 'getNotifications')
    for (const filter of filters) {
        dispatch(baseApi.util.updateQueryData('getNotifications', filter, (draft) => {
            if (draft?.pages) recipe(draft, filter)
        }))
    }
}

// notification:new and notification:update. A row whose updatedAt changed (a new like on a grouped row, an accepted request)
// moves to the top of every list it belongs in. A row that did not change time is replaced where it is.
const notificationUpserted = (row) => (dispatch, getState) => {
    const id = String(row._id)
    eachList(dispatch, getState, (draft, filter) => {
        for (const page of draft.pages) {
            const index = page.rows.findIndex(r => String(r._id) === id)
            if (index === -1) continue
            if (page.rows[index].updatedAt === row.updatedAt && matchesFilter(row, filter)) {
                page.rows[index] = row
                return
            }
            page.rows.splice(index, 1)
        }
        if (matchesFilter(row, filter) && draft.pages[0]) draft.pages[0].rows.unshift(row)
    })
    dispatch(baseApi.util.invalidateTags([COUNTS, SUMMARY]))
    // What this user may open has changed, so an open journal page and the Library load again
    if (ACCESS_TYPES.includes(row.type)) dispatch(baseApi.util.invalidateTags(['Journal', 'Followers', 'Library']))
    // An open Pending list shows who is waiting now, since "Approve all" approves all of them
    if (row.type === "follow_request" && row.journal) dispatch(baseApi.util.invalidateTags([{ type: 'Followers', id: String(row.journal._id) }]))
}

// notification:remove. The rows were deleted (an unfollow, a removed comment, a deleted journal...)
const notificationsRemoved = (ids = []) => (dispatch, getState) => {
    const gone = new Set(ids.map(String))
    eachList(dispatch, getState, (draft) => {
        for (const page of draft.pages) page.rows = page.rows.filter(r => !gone.has(String(r._id)))
    })
    dispatch(baseApi.util.invalidateTags([COUNTS, SUMMARY]))
}

// notification:read, and the read mutations before the server answers.
// ids: the rows marked read. all + filter: every row under that filter ("unread" marks everything, like the API)
const notificationsRead = ({ ids, all = false, filter = "all" }) => (dispatch, getState) => {
    const picked = new Set((ids ?? []).map(String))
    const under = filter === "unread" ? "all" : filter
    eachList(dispatch, getState, (draft) => {
        for (const page of draft.pages) {
            for (const row of page.rows) {
                if (all ? matchesFilter(row, under) : picked.has(String(row._id))) row.isRead = true
            }
        }
    })
    dispatch(baseApi.util.invalidateTags([COUNTS]))
}

export { notificationUpserted, notificationsRemoved, notificationsRead }
