import baseApi from "../api/baseApi"

// Takes one person out of the loaded pages of these tabs. The cursor of the next page is a name, so it stays right,
// and the pages already loaded do not have to load again.
const personLeftTabs = (uid, tabs) => (dispatch) => {
    for (const tab of tabs) {
        dispatch(baseApi.util.updateQueryData('getPeople', tab, (draft) => {
            for (const page of draft.pages) page.people = page.people.filter(p => p._id !== uid)
        }))
    }
}

export { personLeftTabs }
