import { motion } from "motion/react";
import { Check, Infinity as InfinityIcon, Lock, Sparkles } from "lucide-react";
import { fadeUp } from "../../utils/animations";
import SoftCard from "../common/SoftCard";

const PERKS = [
    [Lock, "Every entry, in full — not just the titles"],
    [Sparkles, "Journey progress and milestones"],
    [InfinityIcon, "All future updates, forever"],
    [Check, "You're followed automatically"],
];

// What is being bought: the journey and what a subscription unlocks
const SubscribeSummary = ({ journey }) => {
    return (
        <motion.section {...fadeUp()}>
            <h1 className="page-title">Unlock this journey</h1>
            <SoftCard size="none" className="mt-6 flex overflow-hidden">
                <div className="relative w-32 shrink-0 self-stretch min-h-32 bg-card">
                    {journey.cover && <img src={journey.cover} alt="" className="absolute inset-0 size-full object-cover" />}
                </div>
                <div className="min-w-0 p-5">
                    <h2 className="font-medium text-ink">{journey.title}</h2>
                    <p className="text-sm text-muted">by {journey.owner?.fullName ?? "the author"}</p>
                    <p className="micro mt-2">{journey.chapters.length} chapters · {journey.entryCount} entries</p>
                </div>
            </SoftCard>
            <ul className="mt-6 flex flex-col gap-3 text-sm text-ink-2">
                {PERKS.map(([Icon, text]) => (
                    <li key={text} className="flex items-center gap-3">
                        <span className="grid size-8 place-items-center rounded-full bg-card text-ink shadow-soft"><Icon className="size-4" aria-hidden="true" /></span>
                        {text}
                    </li>
                ))}
            </ul>
        </motion.section>
    );
}

export default SubscribeSummary;
