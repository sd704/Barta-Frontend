import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// ← Library / Journey title; state is passed on so the journey page keeps the same back target
const EntryBreadcrumb = ({ back, journey, state }) => {
    return (
        <nav className="micro mb-8 flex items-center gap-2">
            <ArrowLeft className="size-3" aria-hidden="true" />
            <Link to={back.to} className="hover:text-ink transition-colors">{back.label}</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/journal/${journey.slug}`} state={state} className="hover:text-ink transition-colors truncate max-w-xs">{journey.title}</Link>
        </nav>
    );
}

export default EntryBreadcrumb;
