// Row of neumorphic dots, the one at index `active` glows orange
const IndicatorDots = ({ count, active }) => {
    return (
        <div className="flex gap-2">
            {Array.from({ length: count }, (_, i) => {
                const isActive = i === active
                return <div key={i}
                    className={`w-2 h-2 rounded-full ${isActive ? "bg-orange-600" : "bg-zinc-200"}`}
                    style={{
                        boxShadow: isActive
                            ? "3px 3px 6px rgba(255,100,0,0.4), -2px -2px 4px rgba(255,150,50,0.3)"
                            : "inset 2px 2px 4px rgba(0,0,0,0.15), inset -1px -1px 2px rgba(255,255,255,0.7)",
                    }}
                />
            })}
        </div>
    )
}

export default IndicatorDots
