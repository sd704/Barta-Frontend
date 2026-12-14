import { Check } from "lucide-react";
import StatusScreen from "./StatusScreen";
import Button from "./Button";

// Full-screen confirmation (journal created, entry logged, deleted): check mark, title, message lines and one link onward,
// centred over the floating orbs like the logout page
const ConfirmationCard = ({ title, children, linkTo, linkLabel, replace = false }) => {
    return (
        <StatusScreen title={title} message={children}
            icon={<Check className="size-8 text-accent" strokeWidth={1.75} aria-hidden="true" />}>
            <Button to={linkTo} replace={replace} full>{linkLabel}</Button>
        </StatusScreen>
    );
}

export default ConfirmationCard;
