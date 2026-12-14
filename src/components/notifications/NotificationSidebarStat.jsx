const NotificationSidebarStat = ({ label, value }) => {

    // New connections     5
    //New journey followers     12

    return (
        <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-muted">{label}</span>
            <span className="font-mono text-2xl font-normal tabular-nums text-ink">{value}</span>
        </div>
    )
}

export default NotificationSidebarStat
