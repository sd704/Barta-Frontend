import baseApi from "../api/baseApi"
import { CONNECTION_TABS } from "../../utils/connectionConfig"

// Takes one person out of the loaded pages of these tabs. The cursor of the next page is a name, so it stays right,
// and the pages already loaded do not have to load again.
const personLeftTabs = (uid, tabs) => (dispatch) => {
    for (const tab of tabs) {
        dispatch(baseApi.util.updateQueryData('getPeople', tab, (draft) => {
            for (const page of draft.pages) page.people = page.people.filter(p => p._id !== uid)
        }))
    }
}

// Updates one person in every loaded search. change(myUid) gives the new connectionData fields.
// Without a filter the card stays and its buttons change; a filtered list drops a person who no longer fits.
const searchPersonChanged = (uid, change) => (dispatch, getState) => {
    const state = getState()
    const myUid = baseApi.endpoints.getLoggedInUser.select(undefined)(state).data?._id

    for (const arg of baseApi.util.selectCachedArgsForQuery(state, 'searchPeople')) {
        dispatch(baseApi.util.updateQueryData('searchPeople', arg, (draft) => {
            for (const page of draft.pages) {
                const index = page.people.findIndex(p => p._id === uid)
                if (index === -1) continue

                const person = page.people[index]
                Object.assign(person.connectionData, change(myUid))
                if (person.connectionData.blockedByMe) delete person.about // Only the small card is kept of someone you blocked

                if (arg.filter && !CONNECTION_TABS[arg.filter].filter(person, myUid)) {
                    page.people.splice(index, 1)
                    draft.pages[0].total -= 1
                }
            }
        }))
    }
}

export { personLeftTabs, searchPersonChanged }
