import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import cn from "../../utils/cn";

const PrevNextCard = ({ side, entry, journalId }) => {
    const { state } = useLocation(); // keeps the "back to ..." target while moving between entries
    if (!entry)
        return (
            <div className={cn("hidden medium:block rounded-2xl bg-card p-5 shadow-soft", side === "next" && "text-right")}>
                <div className="micro">{side === "prev" ? "Start of journey" : "End of journey"}</div>
            </div>
        );
    return (
        <Link to={`/journal/${journalId}/entry/${entry.id}`} state={state}
            className={cn("group block rounded-2xl bg-card p-5 shadow-soft transition duration-200 ease-out-expo hover:-translate-y-0.5 hover:shadow-lift",
                side === "next" && "text-right")}>
            <div className={cn("micro mb-3 flex items-center gap-2", side === "next" && "justify-end")}>
                {side === "prev" && <ArrowLeft className="size-3" aria-hidden="true" />}
                {side === "prev" ? "Previous" : "Next"}
                {side === "next" && <ArrowRight className="size-3" aria-hidden="true" />}
            </div>
            <h4 className="font-medium text-ink group-hover:text-accent transition-colors text-balance">{entry.title}</h4>
            <div className="micro mt-2">
                {entry.type} ·{" "}
                {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", })}
            </div>
        </Link>
    );
}

export default PrevNextCard;
