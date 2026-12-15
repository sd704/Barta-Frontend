import SoftCard from "../common/SoftCard";

// A titled card of settings rows, separated by hairlines
const SettingsGroup = ({ title, children }) => {
    return (
        <section aria-label={title}>
            <h2 className="micro mb-3 px-1">{title}</h2>
            <SoftCard size="none" className="divide-y divide-divider">{children}</SoftCard>
        </section>
    );
}

export default SettingsGroup;
