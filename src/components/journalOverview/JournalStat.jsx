// Big mono number with a small label; dark for the share card
const JournalStat = ({ label, value, dark = false }) => {
    return (
        <div className="pb-2">
            <div className={`font-mono text-2xl font-semibold tabular-nums tracking-tighter ${dark ? "text-[#f4f3f0]" : ""}`}>{value}</div>
            <div className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase ${dark ? "text-[#f4f3f0]/60" : "text-[#71717a]"}`}>{label}</div>
        </div>
    );
}

export default JournalStat;
