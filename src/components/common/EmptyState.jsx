import cn from "../../utils/cn";

// Centred "nothing here" block: icon, title, message, optional action below
const EmptyState = ({ icon: Icon, title, message, action, className = "py-16" }) => {
    return (
        <div className={cn("mx-auto max-w-sm text-center", className)}>
            {Icon && <Icon className="mx-auto mb-6 size-8 text-muted" aria-hidden="true" />}
            <h3 className="text-xl font-medium tracking-tight text-ink">{title}</h3>
            <p className="mt-2 text-sm text-muted">{message}</p>
            {action && <div className="mt-8 flex justify-center">{action}</div>}
        </div>
    );
}

export default EmptyState;
