import { motion } from "motion/react";
import { DISPLAY, LabelMono, Reveal, ease } from "./primitives";

const JOURNEYS = [
    { emoji: "🚀", title: "Building a Startup", followers: "1.2k", entries: 84, milestone: "First paying customer", progress: 68, hue: "from-orange-100 to-amber-50" },
    { emoji: "💪", title: "Fitness Transformation", followers: "3.4k", entries: 126, milestone: "Ran first half-marathon", progress: 54, hue: "from-rose-100 to-orange-50" },
    { emoji: "📚", title: "Learning Japanese", followers: "892", entries: 211, milestone: "Passed N4", progress: 41, hue: "from-stone-100 to-amber-50" },
    { emoji: "✍️", title: "Writing a Book", followers: "612", entries: 47, milestone: "Finished Chapter 7", progress: 72, hue: "from-emerald-50 to-stone-50" },
    { emoji: "🎨", title: "Becoming an Artist", followers: "2.1k", entries: 168, milestone: "First gallery show", progress: 33, hue: "from-amber-50 to-orange-100" },
];

// Asymmetric grid: first card wide, last two half width
const span = (i) => (i === 0 ? "md:col-span-4" : i >= 3 ? "md:col-span-3" : "md:col-span-2");

const ProgressRing = ({ value }) => {
    const c = 2 * Math.PI * 14;
    return (
        <svg width="36" height="36" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="14" stroke="rgba(14,14,16,0.1)" strokeWidth="3" fill="none" />
            <motion.circle cx="18" cy="18" r="14" stroke="#ea580c" strokeWidth="3" fill="none" strokeLinecap="round"
                strokeDasharray={c}
                initial={{ strokeDashoffset: c }}
                whileInView={{ strokeDashoffset: c - (c * value) / 100 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease, delay: 0.3 }}
                transform="rotate(-90 18 18)" />
        </svg>
    );
};

const SectionJourneys = () => {
    return (
        <section id="journeys" className="relative border-t border-[#e7e3da] bg-[#f1ece2]/30 px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Journeys</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-5xl leading-[1.05] md:text-6xl`}>
                        Anything worth pursuing <span className="italic">is worth documenting.</span>
                    </h2>
                </Reveal>
                <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6">
                    {JOURNEYS.map((j, i) => (
                        <Reveal key={j.title} delay={i * 0.06} className={`group ${span(i)}`}>
                            <motion.div whileHover={{ y: -4 }} className="relative h-full overflow-hidden rounded-2xl border border-[#e7e3da] bg-white">
                                <div className={`relative flex h-32 items-end bg-linear-to-br p-5 ${j.hue}`}>
                                    <span className="text-4xl">{j.emoji}</span>
                                    <div className="absolute top-5 right-5"><ProgressRing value={j.progress} /></div>
                                </div>
                                <div className="p-5">
                                    <h3 className={`${DISPLAY} text-2xl leading-tight`}>{j.title}</h3>
                                    <div className="mt-3 flex items-center gap-3 font-mono text-xs text-[#5a5a60]">
                                        <span>{j.followers} followers</span>
                                        <span>·</span>
                                        <span>{j.entries} entries</span>
                                    </div>
                                    <div className="mt-4 border-t border-[#e7e3da] pt-4">
                                        <LabelMono>Latest</LabelMono>
                                        <div className="mt-1 text-sm">{j.milestone}</div>
                                    </div>
                                    {/* Hover timeline preview */}
                                    <div className="mt-4 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                        {[...Array(12)].map((_, k) => (
                                            <span key={k} className={`h-1 flex-1 rounded-full ${k < (j.progress / 100) * 12 ? "bg-orange-600" : "bg-[#e7e3da]"}`} />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SectionJourneys;
