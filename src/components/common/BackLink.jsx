import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import cn from "../../utils/cn";

const BackLink = ({ to, label, state, className = "mb-6" }) => {
    return (
        <Link to={to} state={state} className={cn("micro inline-flex items-center gap-1.5 transition-colors hover:text-ink pointer-coarse:min-h-11", className)}>
            <ArrowLeft className="size-3" aria-hidden="true" /> {label}
        </Link>
    );
}

export default BackLink;
