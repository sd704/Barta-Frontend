const NotifRowCardFirstLine = ({ icon, label, timestamp, }) => {

    // Journey · Learning to Sail the Hebrides     32m
    // Connection request      1h

    return (
        <div className="flex items-center justify-between gap-3">
            <span className="micro flex min-w-0 items-center gap-2 tracking-widest">
                <span className="shrink-0 text-ink/60">{icon}</span>
                <span className="truncate">{label}</span>
            </span>
            <span className="micro shrink-0 tracking-widest">{timestamp}</span>
        </div>
    );
}

export default NotifRowCardFirstLine
