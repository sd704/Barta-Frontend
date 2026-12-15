import StatusPanel from "./StatusPanel"
import CenteredScreen from "./CenteredScreen"

// StatusPanel centred on the screen over drifting orbs (logout, user not found, delete account)
// panelClassName: for a wider or longer panel than the default small card (e.g. "max-w-xl")
const StatusScreen = ({ icon, title, message, panelClassName, children }) => {
    return (
        <CenteredScreen>
            <StatusPanel icon={icon} title={title} message={message} className={panelClassName}>{children}</StatusPanel>
        </CenteredScreen>
    )
}

export default StatusScreen
