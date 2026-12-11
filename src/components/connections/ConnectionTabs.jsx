import TabButtonAccent from "./TabButtonAccent"
import { CONNECTION_TABS } from "../../utils/connectionConfig"

// Discover / Received / Pending / Connected / Blocked, each with its list size
const ConnectionTabs = ({ tabs, counts, active, onChange }) => {
    return (
        <div className="flex gap-3 mb-4">
            {tabs.map(tab => <TabButtonAccent
                key={tab}
                label={CONNECTION_TABS[tab].label}
                count={counts[tab].length}
                isActive={tab === active}
                onClick={() => onChange(tab)}
            />)}
        </div>
    )
}

export default ConnectionTabs
