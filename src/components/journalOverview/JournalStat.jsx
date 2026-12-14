import cn from "../../utils/cn";

// Big mono number with a small label; dark for the share card
const JournalStat = ({ label, value, dark = false }) => {
    return (
        <div className="pb-2">
            <div className={cn("font-mono text-2xl font-semibold tabular-nums tracking-tighter", dark ? "text-accent" : "text-ink")}>{value}</div>
            <div className={cn("label", dark && "text-on-ink/60")}>{label}</div>
        </div>
    );
}

export default JournalStat;
