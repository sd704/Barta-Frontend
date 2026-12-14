import SoftCard from "../common/SoftCard";

const NotificationSidebarCard = ({ title, mono, children }) => {
    return (
        <SoftCard as="section">
            <div className="mb-4 flex items-baseline justify-between">
                <h3 className="font-serif text-lg italic text-ink">{title}</h3>
                {mono && (<span className="micro">{mono}</span>)}
            </div>
            {children}
        </SoftCard>
    )
}

export default NotificationSidebarCard
