import { useEffect, useMemo } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import PageShell from "../components/common/PageShell"
import ListLoader from "../components/common/ListLoader"
import LoadFailed from "../components/common/LoadFailed"
import LoadMore from "../components/common/LoadMore"
import PeopleHeader from "../components/connections/PeopleHeader"
import PeopleSearch from "../components/connections/PeopleSearch"
import ConnectionTabs from "../components/connections/ConnectionTabs"
import TabStatusBar from "../components/connections/TabStatusBar"
import PeopleList from "../components/connections/PeopleList"
import { CONNECTION_TABS, searchCardActions } from "../utils/connectionConfig"
import { normalizeSearch, SEARCH_MIN } from "../utils/nameSearch"
import useConnectionActions from "../hooks/useConnectionActions"
import useToast from "../hooks/useToast"
import { useGetPeopleInfiniteQuery, useGetPeopleCountsQuery, useSearchPeopleInfiniteQuery } from "../redux/api/connectionsApi"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"

// Tabs List
const TABS = Object.keys(CONNECTION_TABS)

const Connections = () => {
    const { ToastComponent, triggerToast } = useToast()

    // The search lives in ?q= and the tab in the URL hash: /people#received, /people?q=john, /people?q=john#received
    const location = useLocation()
    const { hash, search } = location
    const navigate = useNavigate()
    const term = normalizeSearch(new URLSearchParams(search).get("q") ?? "")
    const query = term.length >= SEARCH_MIN ? term : ""
    const searching = query !== ""

    // While searching the tabs filter the results, and none (null) means everyone
    const hashTab = TABS.includes(hash.slice(1)) ? hash.slice(1) : null
    const activeTab = searching ? hashTab : hashTab ?? TABS[0]
    const activeTabIndex = TABS.indexOf(activeTab) // Tab Index in Filters array, -1 for none

    // A bare /people (or an unknown hash) becomes /people#discover
    const needsTab = !searching && !hashTab
    useEffect(() => {
        if (needsTab) navigate({ hash: `#${TABS[0]}` }, { replace: true })
    }, [needsTab, navigate])

    // Only the list on screen loads. The pills get their numbers from the counts.
    const tabList = useGetPeopleInfiniteQuery(activeTab, { skip: searching })
    const searchList = useSearchPeopleInfiniteQuery({ q: query, filter: activeTab }, { skip: !searching })
    const list = searching ? searchList : tabList
    const { data: counts } = useGetPeopleCountsQuery()
    const { data: me } = useGetLoggedInUserQuery()

    // currentData, not data: data keeps the previous list's people while a new one loads, and their buttons would be wrong here
    const pages = list.currentData?.pages
    const people = useMemo(() => pages?.flatMap(page => page.people) ?? [], [pages])

    const connectionActions = useConnectionActions(triggerToast)

    const actionsOf = (person) => searching ? searchCardActions(person, me?._id) : CONNECTION_TABS[activeTab].actions

    // A new search drops the filter. The same search again only replaces the address.
    const onSearch = (next) => {
        const nextSearch = `?${new URLSearchParams({ q: next })}`
        navigate({ search: nextSearch, hash: "" }, { replace: nextSearch === search && !hash })
    }
    const onClearSearch = () => navigate({ search: "", hash: `#${TABS[0]}` })
    // In a search, a second click on the chosen pill removes the filter. Without a search one tab is always open.
    const onPickTab = (tab) => navigate({ search, hash: searching && tab === activeTab ? "" : `#${tab}` })

    const tabLabel = activeTab && CONNECTION_TABS[activeTab].label
    const statusLabel = searching
        ? <>{tabLabel && `${tabLabel} · `}“<span className="normal-case">{query}</span>”</>
        : tabLabel

    let results
    if (pages) results = (
        <>
            <PeopleList listKey={searching ? `search:${query}:${activeTab}` : activeTab} emptyKey={searching ? "search" : activeTab}
                people={people} hasMore={list.hasNextPage} actionsOf={actionsOf} connectionActions={connectionActions} />
            <LoadMore hasMore={list.hasNextPage} loading={list.hasNextPage && list.isFetching} failed={list.isError} onLoad={list.fetchNextPage} />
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
            <div className="sticky top-0 z-10 mb-8 border-b border-divider bg-page/85 backdrop-blur safe-top xshort:relative">
                <div className="flex flex-col gap-3 py-3">
                    <PeopleSearch query={query} onSearch={onSearch} onClear={onClearSearch} />
                    <ConnectionTabs tabs={TABS} counts={searching ? undefined : counts} active={activeTab} onChange={onPickTab} />
                    <TabStatusBar label={statusLabel} resultCount={searching ? pages?.[0]?.total : counts?.[activeTab]} tabCount={TABS.length} activeIndex={activeTabIndex} />
                </div>
            </div>
            {results}
        </PageShell>
    )
}

export default Connections
