import cn from "../../utils/cn"

// Green "Session Active", red "Disconnecting..." while logging out
const SessionStatus = ({ disconnecting }) => {
    return (
        <div className="mb-6 flex items-center justify-center gap-3">
            <div className={cn("size-2 animate-pulse rounded-full", disconnecting ? "bg-danger-strong" : "bg-online")} />
            <span className="font-mono text-xs uppercase text-muted">
                {disconnecting ? "Disconnecting..." : "Session Active"}
            </span>
        </div>
    )
}

export default SessionStatus
