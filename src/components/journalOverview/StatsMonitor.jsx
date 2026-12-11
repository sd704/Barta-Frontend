import { Lock } from "lucide-react";
import ProgressRing from "../common/ProgressRing";
import JournalStat from "./JournalStat";
import FollowersButton from "./FollowersButton";

// Days / entries / milestones, progress ring (locked without full access) and follower count
const StatsMonitor = ({ journey, access, followerCount, isOwner }) => {
    return (
        <div className="rounded-lg bg-zinc-100 border border-black/8 p-5 h-[405px] flex flex-col">
            <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] mb-5">Stats Monitor</div>

            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 lg:divide-y lg:divide-black/8 border-b border-black/8">
                <JournalStat label="Days" value={journey.durationDays.toString()} />
                <JournalStat label="Entries" value={journey.entryCount.toString()} />
                <JournalStat label="Milestones" value={journey.milestoneCount.toString()} />
            </div>
            <div className="mt-5 flex flex-1 items-center justify-between">
                {access === "full" ? (
                    <ProgressRing value={journey.progress} size={84} stroke={5} />
                ) : (
                    <div className="grid size-[84px] place-items-center rounded-full border border-dashed border-zinc-400 text-center">
                        <div>
                            <Lock className="mx-auto size-4 text-[#71717a]" />
                            <div className="mt-1 font-mono text-[8px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Locked</div>
                        </div>
                    </div>
                )}

                <div className="text-right">
                    <div className="font-mono text-2xl font-semibold tabular-nums">{followerCount.toLocaleString()}</div>
                    <FollowersButton journey={journey} isOwner={isOwner} />
                </div>
            </div>
        </div>
    );
}

export default StatsMonitor;
