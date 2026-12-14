import { Share2 } from "lucide-react";
import Button from "../common/Button";
import JournalStat from "./JournalStat";

// Dark card at the bottom of the page: title, stats and share buttons
const ShareCard = ({ journey, authorName, showProgress }) => {
    return (
        <section className="relative mt-16 overflow-hidden rounded-2xl bg-ink p-8 text-on-ink medium:p-12">
            <div className="flex flex-col gap-8 medium:flex-row medium:items-end medium:justify-between">
                <div className="min-w-0">
                    <h3 className="text-2xl medium:text-3xl font-medium tracking-tight break-words">{journey.title}</h3>
                    <p className="mt-2 max-w-md text-sm text-on-ink/70">
                        By {authorName} · {journey.durationDays} days{showProgress ? ` · ${journey.progress}% complete` : ""}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6">
                        <JournalStat dark label="Days" value={journey.durationDays.toString()} />
                        <JournalStat dark label="Entries" value={journey.entryCount.toString()} />
                        <JournalStat dark label="Milestones" value={journey.milestoneCount.toString()} />
                        <JournalStat dark label="Followers" value={journey.followers.toLocaleString()} />
                    </div>
                </div>

                <div className="flex shrink-0 flex-col gap-3">
                    <Button variant="accent" icon={Share2} className="shadow-ink">Share to feed</Button>
                    <Button variant="ghost" className="bg-on-ink/10 text-on-ink shadow-ink hover:bg-on-ink/15 hover:text-on-ink">Create social post</Button>
                </div>
            </div>
        </section>
    );
}

export default ShareCard;
