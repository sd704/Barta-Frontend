import { useEffect, useMemo, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import SearchField from "../components/common/SearchField"
import PageShell from "../components/common/PageShell"
import ListLoader from "../components/common/ListLoader"
import LoadFailed from "../components/common/LoadFailed"
import LoadMore from "../components/common/LoadMore"
import PeopleHeader from "../components/connections/PeopleHeader"
import ConnectionTabs from "../components/connections/ConnectionTabs"
import TabStatusBar from "../components/connections/TabStatusBar"
import PeopleList from "../components/connections/PeopleList"
import { CONNECTION_TABS } from "../utils/connectionConfig"
import useConnectionActions from "../hooks/useConnectionActions"
import useToast from "../hooks/useToast"
import { useGetPeopleInfiniteQuery, useGetPeopleCountsQuery } from "../redux/api/connectionsApi"

// Tabs List
const TABS = Object.keys(CONNECTION_TABS)

const Connections = () => {
    const { ToastComponent, triggerToast } = useToast()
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

    // Only the open tab loads its list. The pills get their numbers from the counts.
    const list = useGetPeopleInfiniteQuery(activeTab)
    const { data: counts } = useGetPeopleCountsQuery()

    // currentData, not data: data keeps the previous tab's people while a new tab loads, and their buttons would be wrong here
    const pages = list.currentData?.pages
    const people = useMemo(() => pages?.flatMap(page => page.people) ?? [], [pages])

    // The search box only filters the people loaded so far, so no further pages load while searching
    const query = search.trim().toLowerCase()
    const filteredList = useMemo(() => (
        query ? people.filter(person => person.fullName.toLowerCase().includes(query)) : people
    ), [people, query])
    const hasMore = list.hasNextPage && !query

    const connectionActions = useConnectionActions(triggerToast)

    let results
    if (pages) results = (
        <>
            <PeopleList activeTab={activeTab} people={filteredList} searching={query !== ""} hasMore={hasMore} connectionActions={connectionActions} />
            <LoadMore hasMore={hasMore} loading={hasMore && list.isFetching} failed={list.isError} onLoad={list.fetchNextPage} />
        </>
    )
    else if (list.isError && !list.isFetching) results = (
        <div className="grid place-items-center">
            <LoadFailed title="Couldn't load people" titleAs="h2" onRetry={list.refetch} />
        </div>
    )
    else results = <ListLoader />

    return (
        <PageShell width="unit-1" footer={ToastComponent}>
            <PeopleHeader />
            <div className="sticky top-0 z-10 mb-8 border-b border-divider bg-page/85 backdrop-blur safe-top xshort:static">
                <div className="flex flex-col gap-3 py-3">
                    <SearchField value={search} placeholder="Search People..." onChange={setSearch} />
                    <ConnectionTabs tabs={TABS} counts={counts} active={activeTab} onChange={(tab) => navigate({ hash: `#${tab}` })} />
                    <TabStatusBar label={CONNECTION_TABS[activeTab].label} resultCount={counts?.[activeTab]} tabCount={TABS.length} activeIndex={activeTabIndex} />
                </div>
            </div>
            {results}
        </PageShell>
    )
}

export default Connections
