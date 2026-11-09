import { Link } from "react-router";
import { Circle, Trophy, Lightbulb, Compass, AlertTriangle, Rocket, Heart, MessageCircle, Share2, ArrowUpRight } from "lucide-react";

export const typeMeta = {
    journal: { label: "Journal", Icon: Circle, color: "text-[#71717a]", bg: "bg-[#71717a]/15", bg2: "#71717a" },
    milestone: { label: "Milestone", Icon: Trophy, color: "text-[#ff5c35]", bg: "bg-[#ff5c35]/10", bg2: "#ff5c35" },
    lesson: { label: "Lesson", Icon: Lightbulb, color: "text-[#f5a524]", bg: "bg-[#f5a524]/10", bg2: "#f5a524" },
    decision: { label: "Decision", Icon: Compass, color: "text-[#007aff]", bg: "bg-[#007aff]/10", bg2: "#007aff" },
    failure: { label: "Failure", Icon: AlertTriangle, color: "text-[#ef4444]", bg: "bg-[#ef4444]/10", bg2: "#ef4444" },
    launch: { label: "Launch", Icon: Rocket, color: "text-[#32d74b]", bg: "bg-[#32d74b]/10", bg2: "#32d74b" },
};

const fmtDateTime = (iso) => {
    const d = new Date(iso);
    return {
        date: d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        time: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    };
}

const TimelineEntry = ({ entry, journeySlug }) => {
    const meta = typeMeta[entry.type];
    const { date, time } = fmtDateTime(entry.date);
    const Icon = meta.Icon;
    const big = entry.type === "milestone" || entry.type === "launch";
    return (
        <div className="relative pl-12 sm:pl-16">
            {/* Node */}
            <div className={`absolute top-1 grid place-items-center rounded-full bg-white ${big ? "left-2 size-9" : "left-3.5 size-6"}`}>
                <div className={` grid place-items-center rounded-full ${meta.bg} ${big ? "left-2 size-9" : "left-3.5 size-6"}`}>
                    <Icon className={`${meta.color} ${big ? "size-4" : "size-3"}`} strokeWidth={2.25} />
                </div>
            </div>

            {/* Journal Entry Card */}
            <Link to={`/journal/${journeySlug}/entry/${entry.id}`}
                className="group block bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)] card-lift card-lift-hover rounded-lg p-5 sm:p-6"
            >

                {/* JOURNAL . JAN 8, 2024 . 10:30 AM */}
                <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 min-w-0">
                        <span className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase ${meta.color}`}>{meta.label}</span>
                        <span className="size-0.5 rounded-full bg-[#71717a]/50 shrink-0" />
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] truncate">{date} · {time}</span>
                    </div>
                    <ArrowUpRight className="size-4 text-[#71717a] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>

                {/* Title and Description */}
                <h4 className="text-lg font-medium tracking-tight text-balance">{entry.title}</h4>
                <p className="mt-2 text-sm text-[#71717a] leading-relaxed text-pretty">{entry.preview}</p>

                {/* Optional Cover Image */}
                {entry.cover && (
                    <div className="mt-4 aspect-video overflow-hidden rounded-md bg-[#efeeea]">
                        <img src={entry.cover} alt="" loading="lazy" className="size-full object-cover" />
                    </div>
                )}

                {/* Divider Line -> Border */}
                <div className="mt-5 pt-4 border-t border-[rgba(0, 0, 0, 0.08)] flex items-center justify-between gap-3 flex-wrap">

                    {/* Tags and Mood */}
                    <div className="flex items-center gap-2 flex-wrap">
                        {entry.tags.map((t) => (
                            <span key={t} className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-200 px-2 py-1 text-[#18181b]/70">{t}</span>
                        ))}
                        {entry.mood && (<span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Mood · {entry.mood}</span>)}
                    </div>

                    {/* Likes, Comments, Share */}
                    <div className="flex items-center gap-4 text-[#71717a]">
                        <span className="flex items-center gap-1.5 text-xs">
                            <Heart className="size-3.5" />
                            <span className="font-mono tabular-nums">{entry.likes}</span>
                        </span>
                        <span className="flex items-center gap-1.5 text-xs">
                            <MessageCircle className="size-3.5" />
                            <span className="font-mono tabular-nums">{entry.comments.length}</span>
                        </span>
                        <Share2 className="size-3.5" />
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default TimelineEntry;