import PageShell from '../common/PageShell'

// Scrolling page with a centred column: 2 units for the profile, 1 unit for the info pages.
// The info pages centre their box in the viewport (between the status bar and the phone strip) and scroll when it is taller
const ProfileLayout = ({ width = "unit-2", children }) => {
    if (width === "unit-1") return (
        <div className="h-dvh w-full overflow-y-auto scroll-stable">
            <main className="grid min-h-full place-items-center page-x pb-(--tabbar-h) safe-top">
                <div className="w-full max-w-unit-1 py-8 medium:py-16">{children}</div>
            </main>
        </div>
    )

    return (
        <PageShell width={width} className="flex flex-col gap-12">
            {children}
        </PageShell>
    )
}

export default ProfileLayout
