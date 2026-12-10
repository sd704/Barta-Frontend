import { useEffect, useMemo, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import SearchBar from "../components/SearchBar"
import TabButtonAccent from "../components/TabButtonAccent"
import UserCard from "../components/UserCard"
import LoadingDots from '../components/LoadingDots'
import { CONNECTION_ACTIONS, CONNECTION_TABS } from "../utils/connectionConfig"
import useConnectionActions from "../hooks/useConnectionActions"
import useToast from "../hooks/useToast"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import { useGetDiscoverQuery, useGetReceivedQuery, useGetPendingQuery, useGetConnectedQuery, useGetBlockedQuery } from "../redux/api/connectionsApi"

// Tabs List
const TABS = Object.keys(CONNECTION_TABS)

// For AnimatePresence
const variants = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.05 } } }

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

    if (loading) return (<LoadingDots />)
    return (
        <div className="h-screen p-4 sm:p-8 overflow-y-scroll">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">PEOPLE</h1>
                    <p className="text-zinc-500 text-xs font-mono mt-1 uppercase tracking-widest">Find · Connect · Curate</p>
                </motion.div>

                {/* Search */}
                <div className="mb-6">
                    <SearchBar id="search" value={search} placeholder="Search People..." onChange={setSearch} />
                </div>

                {/* Tabs */}
                <div className="flex gap-3 mb-4">
                    {TABS.map((tab, i) => <TabButtonAccent
                        key={tab}
                        label={CONNECTION_TABS[tab].label}
                        count={tabsObj[tab].length}
                        isActive={i === activeTabIndex}
                        onClick={() => navigate({ hash: `#${tab}` })}
                    />)}
                </div>

                {/* Status bar */}
                <div className="rounded-xl py-2.5 mb-4 flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                        {CONNECTION_TABS[activeTab].label} · {activeList.length} results
                    </span>
                    <div className="flex gap-2">
                        {TABS.map((_, i) => {
                            const activeDot = (i === activeTabIndex)
                            return <div key={i}
                                className={`w-2 h-2 rounded-full ${activeDot ? "bg-orange-600" : "bg-zinc-200"}`}
                                style={{
                                    boxShadow: activeDot
                                        ? "3px 3px 6px rgba(255,100,0,0.4), -2px -2px 4px rgba(255,150,50,0.3)"
                                        : "inset 2px 2px 4px rgba(0,0,0,0.15), inset -1px -1px 2px rgba(255,255,255,0.7)",
                                }}
                            />
                        })}
                    </div>
                </div>

                {/* List */}
                <div>
                    <AnimatePresence mode="popLayout">
                        <motion.div key={activeTab} variants={variants} initial="initial" animate="animate" className="space-y-3">
                            {filteredList.map(person => (
                                <UserCard key={person?._id} id={person?._id} activeTab={activeTab} userObj={person} connectionActions={connectionActions} />
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {/* No Results Message */}
                    {filteredList.length === 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="p-10 text-center">
                            <p className="text-zinc-500 font-mono text-sm">NO_RESULTS</p>
                            <p className="text-zinc-400 text-xs mt-1">Try a different filter or tab</p>
                        </motion.div>
                    )}
                </div>

            </div>
            {ToastComponent}
        </div>
    )
}

export default Connections