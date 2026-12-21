import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react"
import { Pin, PinOff, Lock, Users, Globe, BadgeDollarSign, UserCheck } from "lucide-react";
import { author } from "../../mockData/journals";
import { fmtDate, visibilityMeta } from "../../utils/journalMeta";
import useJournalAccess from "../../hooks/useJournalAccess";
import cn from "../../utils/cn";
import { EASE_OUT } from "../../utils/animations";

// Created once, creating it inside render remounts the link on every render
const MotionLink = motion.create(Link)

const statusStyle = {
    active: { label: "Active", text: "text-orange-500", bar: "bg-orange-500" },
    completed: { label: "Completed", text: "text-green-600", bar: "bg-green-600" },
    paused: { label: "Paused", text: "text-amber-500", bar: "bg-amber-500" },
    archived: { label: "Archived", text: "text-zinc-500", bar: "bg-zinc-500" },
};

const VisibilityIcon = ({ v }) => {
    if (v === "private") return <Lock className="size-3" aria-hidden="true" />;
    if (v === "friends") return <Users className="size-3" aria-hidden="true" />;
    if (v === "subscribed") return <span className="micro flex items-center gap-1 text-accent"><BadgeDollarSign className="size-3" aria-hidden="true" /> $5</span>;
    if (v === "selected") return <span className="micro flex items-center gap-1 text-info"><UserCheck className="size-3" aria-hidden="true" /> Approval</span>;
    return <Globe className="size-3" aria-hidden="true" />;
};

// onPin: owner's cards only, the hover button asks to pin / unpin this journey
const JournalCard = ({ journey, showAuthor = false, onPin }) => {

    const s = statusStyle[journey.status];
    const { access } = useJournalAccess(journey);
    const { pathname, hash } = useLocation(); // remembered so the journey page can link back to where you came from
    const by = journey.owner ?? author;
    const visibility = `Visibility: ${visibilityMeta[journey.visibility]?.label ?? "Public"}`;
    const withText = journey.visibility === "subscribed" || journey.visibility === "selected";
    const PinIcon = journey.pinned ? PinOff : Pin;
    const pinLabel = journey.pinned ? "Unpin Journal" : "Pin Journal";

    return (
        <MotionLink to={`/journal/${journey.id}`} state={{ backTo: pathname + hash }}
            className="group relative block rounded-2xl bg-card shadow-raised transition-shadow duration-200 hover:shadow-raised-hover"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
        >
            {journey.pinned && (
                <div className="absolute -top-2 -right-2 z-10 grid size-7 place-items-center rounded-full bg-ink text-on-ink shadow-md">
                    <Pin className="size-3" strokeWidth={2.25} aria-hidden="true" />
                </div>
            )}

            {/* Clips the cover flush to the card's top corners */}
            <div className="overflow-hidden rounded-2xl">
                <div className="relative aspect-video overflow-hidden bg-page">
                    {journey.cover && <img src={journey.cover} alt="" width={1280} height={720} loading="lazy" decoding="async"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-102" />}
                    <div role="img" aria-label={visibility} title={visibility}
                        className={cn("absolute top-3 right-3 grid h-7 place-items-center rounded-full bg-page text-muted", withText ? "px-3" : "w-7")}>
                        <VisibilityIcon v={journey.visibility} />
                    </div>
                </div>

                <div className="p-5">
                    <div className="flex min-h-6 items-center justify-between mb-2">
                        <span className="micro">{journey.category}</span>
                        {onPin && (
                            <button
                                className="relative grid size-6 place-items-center rounded-full text-muted opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 pointer-coarse:after:absolute pointer-coarse:after:-inset-3 hover:bg-page hover:text-accent transition-opacity"
                                onClick={(e) => { e.preventDefault(); onPin(journey); }}
                                aria-label={pinLabel}
                                title={pinLabel}
                            >
                                <PinIcon className="size-4" aria-hidden="true" />
                            </button>
                        )}
                    </div>
                    <h3 className="text-base font-medium tracking-tight break-words text-ink transition-colors duration-200 group-hover:text-accent">{journey.title}</h3>

                    {/* by Mira Okafor -> Library / Discover cards */}
                    {showAuthor && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                            <span className="grid size-5 place-items-center rounded-full bg-page border border-divider font-mono text-xs leading-none">{by.initials}</span>
                            by <span className="font-medium text-ink-2">{by.fullName}</span>
                        </p>
                    )}

                    <p className="mt-1.5 min-h-12 text-sm text-muted line-clamp-2 leading-relaxed">{journey.description}</p>

                    <div className="mt-5 pt-4 border-t border-divider flex items-center justify-between">
                        <div className="flex gap-4">
                            <div>
                                <div className="font-mono text-sm font-semibold tabular-nums text-ink">{journey.entryCount}</div>
                                <div className="micro">Entries</div>
                            </div>
                            <div>
                                <div className="font-mono text-sm font-semibold tabular-nums text-ink">{journey.milestoneCount}</div>
                                <div className="micro">Miles</div>
                            </div>
                            <div>
                                <div className="font-mono text-sm font-semibold tabular-nums text-ink">{journey.followers}</div>
                                <div className="micro">Followers</div>
                            </div>
                        </div>
                    </div>

                    {access !== "full" ? (
                        <div className="micro mt-4 flex items-center gap-1.5">
                            <Lock className="size-3" aria-hidden="true" /> {journey.visibility === "subscribed" ? "Progress for subscribers" : "Progress for approved followers"}
                        </div>
                    ) : (
                        <div className="mt-4 flex items-center gap-3">
                            <div className="h-1 flex-1 rounded-full bg-page overflow-hidden">
                                <div className={cn("h-full", s.bar)} style={{ width: `${journey.progress}%` }} />
                            </div>
                            <span className="font-mono text-xs font-semibold tabular-nums text-ink w-9 text-right">{journey.progress}%</span>
                        </div>
                    )}

                    <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="micro">Updated {fmtDate(journey.lastUpdated)}</span>
                        <span className={cn("micro", s.text)}>{s.label}</span>
                    </div>
                </div>
            </div>
        </MotionLink>
    );
}

export default JournalCard;
