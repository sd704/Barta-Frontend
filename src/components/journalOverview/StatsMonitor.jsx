import { Lock } from "lucide-react";
import ProgressRing from "../common/ProgressRing";
import JournalStat from "./JournalStat";
import FollowersButton from "./FollowersButton";

// Days / entries / milestones, progress ring (locked without full access) and follower count.
// The sidebar card from large up, below large it is in the stats popup. Same layout in both.
const StatsMonitor = ({ journey, access, followerCount }) => {
    return (
        <div className="flex flex-col rounded-3xl bg-card p-8 shadow-soft">
            <div className="micro mb-6">Stats Monitor</div>

            <div className="grid grid-cols-1 gap-3 divide-y divide-divider border-b border-divider">
                <JournalStat label="Days" value={journey.durationDays.toString()} />
                <JournalStat label="Entries" value={journey.entryCount.toString()} />
                <JournalStat label="Milestones" value={journey.milestoneCount.toString()} />
            </div>
            <div className="mt-6 flex items-center justify-between gap-6">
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
                    <FollowersButton />
                </div>
            </div>
        </div>
    );
}

export default StatsMonitor;
