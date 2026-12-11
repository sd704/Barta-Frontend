import { motion, AnimatePresence } from "motion/react"
import UserCard from "./UserCard"
import NoResults from "../common/NoResults"

const variants = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.05 } } }

// Cards fade in again whenever the tab changes
const PeopleList = ({ activeTab, people, connectionActions }) => {
    return (
        <div>
            <AnimatePresence mode="popLayout">
                <motion.div key={activeTab} variants={variants} initial="initial" animate="animate" className="space-y-3">
                    {people.map(person => (
                        <UserCard key={person?._id} activeTab={activeTab} userObj={person} connectionActions={connectionActions} />
                    ))}
                </motion.div>
            </AnimatePresence>
            {people.length === 0 && <NoResults />}
        </div>
    )
}

export default PeopleList
