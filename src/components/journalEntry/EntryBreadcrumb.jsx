import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// ← Library / Journey title; state is passed on so the journey page keeps the same back target
const EntryBreadcrumb = ({ back, journey, state }) => {
    return (
        <nav className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-10">
            <ArrowLeft className="size-3" />
            <Link to={back.to} className="hover:text-[#18181b] transition-colors">{back.label}</Link>
            <span>/</span>
            <Link to={`/journal/${journey.slug}`} state={state} className="hover:text-[#18181b] transition-colors truncate max-w-[40ch]">{journey.title}</Link>
        </nav>
    );
}

export default EntryBreadcrumb;
