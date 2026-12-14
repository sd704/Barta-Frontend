// Scrolling page, 2 width units: notification feed in <main>, stats sidebar in the 1/3 column (after the feed below large)
const NotificationsLayout = ({ sidebar, children }) => {
    return (
        <div className="h-dvh w-full overflow-y-auto scroll-stable text-ink">
            <div className="page-x page-pb page-pt">
                <div className="mx-auto grid w-full max-w-unit-2 grid-cols-1 gap-8 large:cols-2-1">
                    <main className="min-w-0">{children}</main>
                    {sidebar}
                </div>
            </div>
        </div>
    )
}

export default NotificationsLayout
