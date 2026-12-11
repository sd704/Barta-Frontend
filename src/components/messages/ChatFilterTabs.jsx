import TabButton from "./TabButton"

const ChatFilterTabs = ({ filters, active, onChange }) => {
    return (
        <div className="flex gap-3 mb-6 px-6">
            {filters.map(tab => <TabButton key={tab} label={tab} isActive={active === tab} onClick={() => onChange(tab)} />)}
        </div>
    )
}

export default ChatFilterTabs
