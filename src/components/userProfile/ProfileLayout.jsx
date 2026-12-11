// Scrolling page with a centered max-w-6xl column; hideScrollbar keeps it scrollable without the bar
const ProfileLayout = ({ hideScrollbar = false, children }) => {
    const scroll = hideScrollbar
        ? "overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        : "overflow-y-scroll"
    return (
        <div className={`h-screen p-6 md:p-12 ${scroll}`}>
            <div className="max-w-6xl mx-auto">{children}</div>
        </div>
    )
}

export default ProfileLayout
