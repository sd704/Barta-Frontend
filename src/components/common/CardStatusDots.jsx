import IndicatorDots from "./IndicatorDots"

// Three dots at the bottom right of a RaisedCard
const CardStatusDots = ({ active = 2 }) => {
    return (
        <div className="flex flex-row-reverse justify-between items-center px-4 mt-6">
            <IndicatorDots count={3} active={active} />
        </div>
    )
}

export default CardStatusDots
