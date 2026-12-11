// Centered "nothing here" block: optional icon, title, message, optional action below
const EmptyState = ({ icon: Icon, title, message, action, className = "py-24" }) => {
    return (
        <div className={`text-center ${className}`}>
            {Icon && <Icon className="mx-auto mb-5 size-8 text-[#71717a]" />}
            <h3 className="text-xl font-medium tracking-tight">{title}</h3>
            <p className="mt-2 text-sm text-[#71717a]">{message}</p>
            {action}
        </div>
    );
}

export default EmptyState;
