import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

const PrevNextCard = ({ side, entry, slug }) => {
    const { state } = useLocation(); // keeps the "back to ..." target while moving between entries
    if (!entry)
        return (
            <div className={`hidden sm:block rounded-lg bg-zinc-100 border border-zinc-300 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] p-5 text-[#71717a] ${side === "next" ? "text-right" : ""}`}>
                <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">{side === "prev" ? "Start of journey" : "End of journey"}</div>
            </div>
        );
    return (
        <Link to={`/journal/${slug}/entry/${entry.id}`} state={state}
            className={`group block rounded-lg bg-zinc-100 border border-zinc-300 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] p-5
                transition-[transform,box-shadow,border-color] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]
                hover:-translate-y-0.5 hover:border-zinc-500 hover:shadow-[0_2px_0_rgba(0,0,0,0.02),0_12px_28px_-12px_rgba(24,24,27,0.18)]
                ${side === "next" ? "text-right" : ""}`}>
            <div className={`flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-3 ${side === "next" ? "justify-end" : ""}`}>
                {side === "prev" && <ArrowLeft className="size-3" />}
                {side === "prev" ? "Previous" : "Next"}
                {side === "next" && <ArrowRight className="size-3" />}
            </div>
            <h4 className="font-medium text-[#18181b] group-hover:text-[#ff5c35] transition-colors text-balance">{entry.title}</h4>
            <div className="mt-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                {entry.type} ·{" "}
                {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", })}
            </div>
        </Link>
    );
}

export default PrevNextCard;
