import { motion } from "motion/react";
import SoftCard from "../common/SoftCard";
import { DISPLAY, LabelMono, Reveal, StaticDemo, WindowFrame, ease } from "./primitives";

const DRIFT = ["Trending", "For You", "Recommended", "Promoted", "Suggested"];

const UPDATES = [
    { who: "Maya", what: "added a chapter to Fitness Transformation", time: "2h" },
    { who: "Jonas", what: "hit 100 followers on Building a Startup", time: "5h" },
    { who: "Ayaka", what: "new entry · Learning Japanese", time: "1d" },
];

const SectionFeed = () => {
    return (
        <section className="relative overflow-hidden border-t border-divider px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-5xl text-center">
                <Reveal>
                    <LabelMono>No algorithmic feed</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                        No engagement hacks. <br />
                        <span className="text-muted italic">No rage bait.</span>
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-muted">
                        No algorithm deciding what you see. Just the people, and the stories, you chose.
                    </p>
                </Reveal>

                <div className="relative mt-16 min-h-105">
                    {/* drifting recommendations that never land (other apps, deliberately generic) */}
                    {DRIFT.map((t, i) => (
                        <motion.div key={t} aria-hidden="true"
                            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: [0, 0.5, 0], scale: [0.9, 1, 0.95] }}
                            transition={{ duration: 4, delay: i * 0.7, repeat: Infinity, ease }}
                            className="absolute rounded-xl border border-divider bg-card px-3 py-2 font-mono text-xs text-muted"
                            style={{ left: `${10 + i * 17}%`, top: `${15 + (i % 3) * 25}%` }}>
                            {t}
                        </motion.div>
                    ))}

                    {/* center card */}
                    <Reveal delay={0.1} className="relative z-10 mx-auto max-w-md">
                        <WindowFrame title="your feed">
                            <div className="p-6 text-left medium:p-8">
                                <LabelMono>Today</LabelMono>
                                <StaticDemo className="mt-4 flex flex-col gap-3">
                                    {UPDATES.map((e) => (
                                        <SoftCard key={e.who} size="sm" className="flex items-center gap-3">
                                            <div className="size-8 shrink-0 rounded-full bg-linear-to-br from-orange-600 to-amber-300" />
                                            <p className="min-w-0 flex-1 text-sm">
                                                <span className="font-medium text-ink">{e.who}</span> <span className="text-ink-2">{e.what}</span>
                                            </p>
                                            <span className="micro shrink-0 tracking-widest">{e.time}</span>
                                        </SoftCard>
                                    ))}
                                </StaticDemo>
                                <div className="mt-6 border-t border-divider pt-6 text-center">
                                    <LabelMono>Nothing else.</LabelMono>
                                </div>
                            </div>
                        </WindowFrame>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default SectionFeed;
