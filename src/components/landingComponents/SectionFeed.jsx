import { motion } from "motion/react";
import { DISPLAY, LabelMono, Reveal, WindowFrame, ease } from "./primitives";

const DRIFT = ["Trending", "For You", "Recommended", "Promoted", "Suggested"];

const UPDATES = [
    { who: "Maya", what: "added a chapter to Fitness Transformation", time: "2h" },
    { who: "Jonas", what: "hit 100 followers on Building a Startup", time: "5h" },
    { who: "Ayaka", what: "new entry · Learning Japanese", time: "1d" },
];

const SectionFeed = () => {
    return (
        <section className="relative overflow-hidden border-t border-[#e7e3da] px-5 py-40 md:px-8">
            <div className="mx-auto max-w-5xl text-center">
                <Reveal>
                    <LabelMono>No algorithmic feed</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-5xl leading-[1.05] md:text-6xl`}>
                        No engagement hacks. <br />
                        <span className="text-[#5a5a60] italic">No rage bait.</span>
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-[#5a5a60]">
                        No algorithm deciding what you see. Just the people, and the stories, you chose.
                    </p>
                </Reveal>

                <div className="relative mt-20 h-[420px]">
                    {/* drifting recommendations that never land */}
                    {DRIFT.map((t, i) => (
                        <motion.div key={t}
                            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: [0, 0.5, 0], scale: [0.9, 1, 0.95] }}
                            transition={{ duration: 4, delay: i * 0.7, repeat: Infinity, ease }}
                            className="absolute rounded-xl border border-[#e7e3da] bg-white px-3 py-2 font-mono text-xs text-[#5a5a60]"
                            style={{ left: `${10 + i * 17}%`, top: `${15 + (i % 3) * 25}%` }}>
                            {t}
                        </motion.div>
                    ))}

                    {/* center card */}
                    <Reveal delay={0.1} className="relative z-10 mx-auto max-w-md">
                        <WindowFrame title="your feed">
                            <div className="p-6 text-left">
                                <LabelMono>Today</LabelMono>
                                <div className="mt-4 space-y-3">
                                    {UPDATES.map((e) => (
                                        <div key={e.who} className="-m-2 flex items-center gap-3 rounded-lg p-2 hover:bg-[#f1ece2]/60">
                                            <div className="h-8 w-8 rounded-full bg-linear-to-br from-orange-600 to-amber-300" />
                                            <div className="flex-1 text-sm">
                                                <span className="font-medium">{e.who}</span> <span className="text-[#5a5a60]">{e.what}</span>
                                            </div>
                                            <span className="font-mono text-xs text-[#5a5a60]">{e.time}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-5 border-t border-[#e7e3da] pt-5 text-center">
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
