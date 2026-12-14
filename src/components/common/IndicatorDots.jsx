import cn from "../../utils/cn"

// Row of neumorphic dots, the one at index `active` glows orange
const IndicatorDots = ({ count, active }) => {
    return (
        <div className="flex gap-2" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
                <span key={i} className={cn("size-2 rounded-full",
                    i === active ? "bg-accent shadow-led-on" : "bg-page shadow-led-off")} />
            ))}
        </div>
    )
}

export default IndicatorDots
