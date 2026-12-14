import { useEffect, useMemo, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import SearchField from "../components/common/SearchField"
import PageShell from "../components/common/PageShell"
import PageLoader from '../components/common/PageLoader'
import PeopleHeader from "../components/connections/PeopleHeader"
import ConnectionTabs from "../components/connections/ConnectionTabs"
import TabStatusBar from "../components/connections/TabStatusBar"
import PeopleList from "../components/connections/PeopleList"
import { CONNECTION_TABS } from "../utils/connectionConfig"
import useConnectionActions from "../hooks/useConnectionActions"
import useToast from "../hooks/useToast"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import { useGetDiscoverQuery, useGetReceivedQuery, useGetPendingQuery, useGetConnectedQuery, useGetBlockedQuery } from "../redux/api/connectionsApi"

// Tabs List
const TABS = Object.keys(CONNECTION_TABS)

const Connections = () => {
    const { ToastComponent, triggerToast } = useToast()
    const { data: loggedInUser } = useGetLoggedInUserQuery()
    const loggedInUserId = loggedInUser?._id
    const [search, setSearch] = useState("") // Search String

    // The tab lives in the URL hash: /people#discover, #received, #pending, #connected, #blocked
    const { hash } = useLocation()
    const navigate = useNavigate()
    const validHash = TABS.includes(hash.slice(1))
    const activeTab = validHash ? hash.slice(1) : TABS[0]
    const activeTabIndex = TABS.indexOf(activeTab) // Tab Index in Filters array

    // A bare /people (or an unknown hash) becomes /people#discover
    useEffect(() => {
        if (!validHash) navigate({ hash: `#${TABS[0]}` }, { replace: true })
    }, [validHash, navigate])

    // Fetch All
    const skip = !loggedInUserId
    const queryArg = { loggedInUserId }
    const discover = useGetDiscoverQuery(queryArg, { skip })
    const received = useGetReceivedQuery(queryArg, { skip })
    const pending = useGetPendingQuery(queryArg, { skip })
    const connected = useGetConnectedQuery(queryArg, { skip })
    const blocked = useGetBlockedQuery(queryArg, { skip })
    const loading = discover.isLoading || received.isLoading || pending.isLoading || connected.isLoading || blocked.isLoading
    // Switch to per-tab lazy loading later

    const tabsObj = {
        discover: discover.data ?? [],
        received: received.data ?? [],
        pending: pending.data ?? [],
        connected: connected.data ?? [],
        blocked: blocked.data ?? []
    }

    const activeList = useMemo(() => (
        [...(tabsObj[activeTab] ?? [])].sort((a, b) => a.fullName.localeCompare(b.fullName))
    ), [tabsObj, activeTab])

    // Filter for search
    const filteredList = useMemo(() => (
        activeList.filter(person => person.fullName.toLowerCase().includes(search.toLowerCase()))
    ), [activeList, search])

    const connectionActions = useConnectionActions(triggerToast)

    if (loading) return (<PageLoader />)
    return (
        <PageShell width="unit-1" footer={ToastComponent}>
            <PeopleHeader />
            <div className="sticky top-0 z-10 mb-8 border-b border-divider bg-page/85 backdrop-blur safe-top xshort:static">
                <div className="flex flex-col gap-3 py-3">
                    <SearchField value={search} placeholder="Search People..." onChange={setSearch} />
                    <ConnectionTabs tabs={TABS} counts={tabsObj} active={activeTab} onChange={(tab) => navigate({ hash: `#${tab}` })} />
                    <TabStatusBar label={CONNECTION_TABS[activeTab].label} resultCount={activeList.length} tabCount={TABS.length} activeIndex={activeTabIndex} />
                </div>
            </div>
            <PeopleList activeTab={activeTab} people={filteredList} searching={search.trim() !== ""} connectionActions={connectionActions} />
        </PageShell>
    )
}

export default Connections
