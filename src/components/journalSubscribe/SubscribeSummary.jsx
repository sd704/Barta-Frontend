import { motion } from "motion/react";
import { Check, Infinity as InfinityIcon, Lock, Sparkles } from "lucide-react";
import { fadeUp } from "../../utils/animations";
import { cardCls } from "../../utils/journalMeta";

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
            <h1 className="text-3xl font-medium tracking-tight">Unlock this journey</h1>
            <div className={`${cardCls} mt-6 flex gap-4 p-4`}>
                <img src={journey.cover} alt="" className="size-20 rounded-md object-cover border border-black/8" />
                <div className="min-w-0">
                    <h2 className="font-medium">{journey.title}</h2>
                    <p className="text-sm text-[#71717a]">by {journey.owner?.fullName ?? "the author"}</p>
                    <p className="mt-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{journey.chapters.length} chapters · {journey.entryCount} entries</p>
                </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm">
                {PERKS.map(([Icon, text]) => (
                    <li key={text} className="flex items-center gap-3">
                        <span className="grid size-7 place-items-center rounded-sm bg-zinc-100 border border-black/8"><Icon className="size-3.5" /></span>
                        {text}
                    </li>
                ))}
            </ul>
        </motion.section>
    );
}

export default SubscribeSummary;
