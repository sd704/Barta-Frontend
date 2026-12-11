import NotifRowCardFirstLine from "./NotifRowCardFirstLine";

// Shared row layout: the icon/label/timestamp line, then the lead (avatar or avatar stack) beside the body
const NotifRowFrame = ({ icon, label, timestamp, lead, center = false, children }) => {
    return (
        <div>
            <NotifRowCardFirstLine icon={icon} label={label} timestamp={timestamp} />
            <div className={`mt-4 flex gap-4 ${center ? "items-center" : "items-start"}`}>
                {lead}
                <div className="min-w-0 flex-1">{children}</div>
            </div>
        </div>
    );
}

export default NotifRowFrame
