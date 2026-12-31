import IndicatorDots from "../common/IndicatorDots"

// "<TAB> · n results" with a dot per tab, the active tab's dot lit
const TabStatusBar = ({ label, resultCount, tabCount, activeIndex }) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="min-w-0 break-words font-mono text-xs uppercase tracking-widest text-muted">
                {label}{resultCount !== undefined && ` · ${resultCount} ${resultCount === 1 ? "result" : "results"}`}
            </span>
            <IndicatorDots count={tabCount} active={activeIndex} />
        </div>
    )
}

export default TabStatusBar
