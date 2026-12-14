const DIGITS = [["4", "text-ink"], ["0", "text-accent"], ["4", "text-ink"]]

// Embossed 404 with a "Page Not Found" tab hanging off the panel's bottom edge
const Big404 = () => {
    return (
        <>
            <div className="flex items-center gap-3 medium:gap-6">
                {DIGITS.map(([digit, color], i) => (
                    <div key={i} className={`select-none font-mono text-[length:clamp(4.5rem,min(22vw,28dvh),8rem)] font-bold leading-none tracking-tighter text-shadow-emboss ${color}`}>{digit}</div>
                ))}
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-page px-6 py-2 shadow-raised">
                <span className="font-mono text-xs uppercase text-muted">Page Not Found</span>
            </div>
        </>
    )
}

export default Big404
