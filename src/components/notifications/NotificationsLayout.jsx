// Scrolling page: notification feed in <main>, sidebar column from lg up
const NotificationsLayout = ({ sidebar, children }) => {
    return (
        <div className="h-screen text-[#201914] overflow-y-scroll">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
                    <main>{children}</main>
                    {sidebar}
                </div>
            </div>
        </div>
    )
}

export default NotificationsLayout
