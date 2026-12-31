import { motion, AnimatePresence } from "motion/react"
import { Ban, Compass, Hourglass, Inbox, Search, Users } from "lucide-react"
import UserCard from "./UserCard"
import EmptyState from "../common/EmptyState"

const variants = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.05 } } }

const EMPTY = {
    discover: { icon: Compass, title: "No one new to meet", message: "Check back later for people you might know." },
    received: { icon: Inbox, title: "No requests", message: "Connection requests sent to you will show up here." },
    pending: { icon: Hourglass, title: "Nothing pending", message: "Requests you send wait here until they're answered." },
    connected: { icon: Users, title: "No connections yet", message: "People you connect with will show up here." },
    blocked: { icon: Ban, title: "No one blocked", message: "People you block will be listed here." },
}

// Cards fade in again whenever the tab changes; searching picks the "nothing matches" empty state.
// hasMore: another page follows, so an empty list is not the end yet
const PeopleList = ({ activeTab, people, searching, hasMore, connectionActions }) => {
    return (
        <div>
            <AnimatePresence mode="popLayout">
                <motion.div key={activeTab} variants={variants} initial="initial" animate="animate" className="flex flex-col gap-3">
                    {people.map(person => (
                        <UserCard key={person?._id} activeTab={activeTab} userObj={person} connectionActions={connectionActions} />
                    ))}
                </motion.div>
            </AnimatePresence>
            {people.length === 0 && !hasMore && (
                <motion.div key={searching ? "search" : activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {searching
                        ? <EmptyState icon={Search} title="Nothing matches" message="Try another search." />
                        : <EmptyState {...EMPTY[activeTab]} />}
                </motion.div>
            )}
        </div>
    )
}

export default PeopleList
