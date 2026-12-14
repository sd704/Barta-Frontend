const SecureConnectionBadge = () => {
    return (
        <div className="mt-8 text-center short:mt-3">
            <div className="inline-flex items-center gap-3 rounded-full px-4 py-2 font-mono text-xs text-muted backdrop-blur supports-backdrop-filter:bg-page/70">
                <div className="size-2 animate-pulse rounded-full bg-online shadow-glow-online" />
                <span>SECURE CONNECTION</span>
            </div>
        </div>
    )
}

export default SecureConnectionBadge
