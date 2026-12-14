import FilterPills from "../common/FilterPills"
import { CONNECTION_TABS } from "../../utils/connectionConfig"

// Discover / Received / Pending / Connected / Blocked, each with its list size
const ConnectionTabs = ({ tabs, counts, active, onChange }) => {
    const options = tabs.map(tab => ({ value: tab, label: CONNECTION_TABS[tab].label, count: counts[tab].length }))
    return <FilterPills label="Connections" options={options} value={active} onChange={onChange} className="gap-2 medium:gap-3" />
}

export default ConnectionTabs
