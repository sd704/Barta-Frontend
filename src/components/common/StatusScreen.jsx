import StatusPanel from "./StatusPanel"
import FloatingOrbs from "./FloatingOrbs"

// StatusPanel centred on the screen over drifting orbs (logout, user not found, 404)
const StatusScreen = ({ icon, title, message, children }) => {
    return (
        <div className="relative h-dvh w-full overflow-y-auto pb-(--tabbar-h)">
            <div className="grid min-h-full place-items-center page-x py-8 short:py-4">
                <StatusPanel icon={icon} title={title} message={message}>{children}</StatusPanel>
            </div>
            <FloatingOrbs />
        </div>
    )
}

export default StatusScreen
