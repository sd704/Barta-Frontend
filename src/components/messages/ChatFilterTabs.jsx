import FilterPills from "../common/FilterPills"

const toLabel = (value) => value.charAt(0) + value.slice(1).toLowerCase()

// "All", "Unread", "Groups", "Archive" on the Messages page
const ChatFilterTabs = ({ filters, active, onChange }) => {
    return (
        <FilterPills className="mb-6 px-5 @md:px-8 xshort:mb-3" label="Filter chats"
            options={filters.map(tab => ({ value: tab, label: toLabel(tab) }))}
            value={active} onChange={onChange} />
    )
}

export default ChatFilterTabs
