const SecureConnectionBadge = () => {
    return (
        <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-3 text-xs font-mono text-zinc-500 px-4 py-2 rounded-xl backdrop-blur supports-backdrop-filter:bg-zinc-200/70">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
                <span>SECURE CONNECTION</span>
            </div>
        </div>
    )
}

export default SecureConnectionBadge
