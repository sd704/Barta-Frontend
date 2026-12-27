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
            <div className="text-center font-mono text-xs uppercase text-muted">Page Not Found</div>
        </>
    )
}

export default Big404
