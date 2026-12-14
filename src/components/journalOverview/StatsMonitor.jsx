import { Lock } from "lucide-react";
import ProgressRing from "../common/ProgressRing";
import JournalStat from "./JournalStat";
import FollowersButton from "./FollowersButton";

// Days / entries / milestones, progress ring (locked without full access) and follower count.
// Sidebar card from large up; below large it sits above the timeline as a compact row (one line from medium)
const StatsMonitor = ({ journey, access, followerCount, isOwner }) => {
    return (
        <div className="flex flex-col rounded-3xl bg-card p-5 shadow-soft large:p-8">
            <div className="micro mb-4 large:mb-6">Stats Monitor</div>

            <div className="flex flex-1 flex-col gap-6 medium:flex-row medium:items-center large:flex-col large:items-stretch large:gap-0">
                <div className="grid grid-cols-3 gap-3 border-b border-divider medium:flex-1 medium:border-b-0 large:flex-none large:grid-cols-1 large:divide-y large:divide-divider large:border-b">
                    <JournalStat label="Days" value={journey.durationDays.toString()} />
                    <JournalStat label="Entries" value={journey.entryCount.toString()} />
                    <JournalStat label="Milestones" value={journey.milestoneCount.toString()} />
                </div>
                <div className="flex items-center justify-between gap-6 large:mt-6 large:flex-1">
                    {access === "full" ? (
                        <ProgressRing value={journey.progress} size={84} stroke={5} color="stroke-accent" trackColor="stroke-page" />
                    ) : (
                        <div className="grid size-21 shrink-0 place-items-center rounded-full border border-dashed border-faint text-center">
                            <div>
                                <Lock className="mx-auto size-4 text-muted" aria-hidden="true" />
                                <div className="micro mt-1">Locked</div>
                            </div>
                        </div>
                    )}

                    <div className="text-right">
                        <div className="font-mono text-2xl font-semibold tabular-nums text-ink">{followerCount.toLocaleString()}</div>
                        <FollowersButton journey={journey} isOwner={isOwner} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StatsMonitor;
