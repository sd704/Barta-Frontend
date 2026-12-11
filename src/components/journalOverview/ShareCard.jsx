import { Share2 } from "lucide-react";
import JournalStat from "./JournalStat";

// Dark card at the bottom of the page: title, stats and share buttons
const ShareCard = ({ journey, authorName, showProgress }) => {
    return (
        <section className="mb-24">
            <div className="rounded-[10px] bg-[#18181b] text-[#f4f3f0] p-8 sm:p-12 overflow-hidden relative">
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 items-end">
                    <div>
                        <h3 className="text-2xl sm:text-3xl font-medium tracking-tight">{journey.title}</h3>
                        <p className="mt-2 text-[#f4f3f0]/70 text-sm max-w-md">
                            By {authorName} · {journey.durationDays} days{showProgress ? ` · ${journey.progress}% complete` : ""}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-6">
                            <JournalStat dark label="Days" value={journey.durationDays.toString()} />
                            <JournalStat dark label="Entries" value={journey.entryCount.toString()} />
                            <JournalStat dark label="Milestones" value={journey.milestoneCount.toString()} />
                            <JournalStat dark label="Followers" value={journey.followers.toLocaleString()} />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <button type="button" className="inline-flex items-center gap-2 rounded-sm bg-[#ff5c35] py-2 pl-2 pr-3 text-white hover:opacity-95 transition-opacity">
                            <Share2 className="size-4" strokeWidth={2.25} />
                            <span className="text-sm font-medium">Share to feed</span>
                        </button>
                        <button type="button" className="inline-flex items-center gap-2 rounded-sm bg-[#f4f3f0]/10 ring-1 ring-[#f4f3f0]/20 py-2 pl-2 pr-3 text-[#f4f3f0] hover:bg-[#f4f3f0]/15 transition-colors">
                            <span className="text-sm font-medium">Create social post</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ShareCard;
