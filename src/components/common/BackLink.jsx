import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const BackLink = ({ to, label, state, className = "mb-6" }) => {
    return (
        <Link to={to} state={state} className={`${className} inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] hover:text-[#18181b] transition-colors`}>
            <ArrowLeft className="size-3" /> {label}
        </Link>
    );
}

export default BackLink;
