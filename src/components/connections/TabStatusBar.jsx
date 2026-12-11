import IndicatorDots from "../common/IndicatorDots"

// "<TAB> · n results" with a dot per tab, the active tab's dot lit
const TabStatusBar = ({ label, resultCount, tabCount, activeIndex }) => {
    return (
        <div className="rounded-xl py-2.5 mb-4 flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                {label} · {resultCount} results
            </span>
            <IndicatorDots count={tabCount} active={activeIndex} />
        </div>
    )
}

export default TabStatusBar
