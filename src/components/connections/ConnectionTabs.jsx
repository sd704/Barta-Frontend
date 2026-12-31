import FilterPills from "../common/FilterPills"
import { CONNECTION_TABS } from "../../utils/connectionConfig"

// Discover / Received / Pending / Connected / Blocked, each with its full list size. No numbers until counts is loaded
const ConnectionTabs = ({ tabs, counts, active, onChange }) => {
    const options = tabs.map(tab => ({ value: tab, label: CONNECTION_TABS[tab].label, count: counts?.[tab] }))
    return <FilterPills label="Connections" options={options} value={active} onChange={onChange} className="gap-2 medium:gap-3" />
}

export default ConnectionTabs
