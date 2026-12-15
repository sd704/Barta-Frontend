import FloatingOrbs from "./FloatingOrbs"

// Full-screen page that centres its children over drifting orbs (logout, delete account, 404, not-found pages).
// The orbs sit on the fixed outer layer and only the content layer scrolls, so tall content moves over still orbs.
const CenteredScreen = ({ children }) => {
    return (
        <div className="relative h-dvh w-full overflow-hidden">
            <FloatingOrbs />
            <div className="absolute inset-0 overflow-y-auto pb-(--tabbar-h)">
                <div className="grid min-h-full place-items-center page-x py-8 short:py-4">{children}</div>
            </div>
        </div>
    )
}

export default CenteredScreen
