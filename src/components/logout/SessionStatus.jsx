// Green "Session Active", red "Disconnecting..." while logging out
const SessionStatus = ({ disconnecting }) => {
    return (
        <div className="mb-8 flex items-center justify-center gap-3">
            <div className={`h-2 w-2 rounded-full animate-pulse ${disconnecting ? "bg-[#DC2828]" : "bg-green-500"}`} />
            <span className="text-xs font-mono uppercase text-zinc-500">
                {disconnecting ? "Disconnecting..." : "Session Active"}
            </span>
        </div>
    )
}

export default SessionStatus
