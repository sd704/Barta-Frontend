import { motion } from "motion/react";
import { Circle, Sparkles, Users } from "lucide-react";
import BackgroundTimeline from "./BackgroundTimeline";
import { Chip, DISPLAY, GhostButton, LabelMono, PAPER_GRAIN, PrimaryButton, WindowFrame, ease } from "./primitives";

const ENTRIES = [
    { date: "Today", title: "First paying customer", body: "She found us through a tweet. Three hours later, the wire cleared." },
    { date: "Yesterday", title: "Refactored the onboarding", body: "Cut signup from 9 steps to 3. Activation jumped 22%." },
    { date: "Mon", title: "Late-night realization", body: "We were building for the wrong customer. Pivot tomorrow." },
];

const HeroMockup = () => {
    return (
        <WindowFrame title="barta.app / journey">
            <div className="grid divide-[#e7e3da] text-left md:grid-cols-[260px_1fr] md:divide-x">
                {/* Sidebar */}
                <div className="bg-[#f1ece2]/40 p-5">
                    <LabelMono>Journey</LabelMono>
                    <h3 className={`${DISPLAY} mt-2 text-3xl leading-tight`}>Building a Startup</h3>
                    <div className="mt-5">
                        <div className="mb-2 flex items-center justify-between text-xs text-[#5a5a60]">
                            <span>Progress</span><span className="font-mono">68%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#e7e3da]">
                            <motion.div initial={{ width: 0 }} animate={{ width: "68%" }} transition={{ duration: 1.4, ease, delay: 1 }} className="h-full bg-orange-600" />
                        </div>
                    </div>
                    <div className="mt-6 space-y-1">
                        {["The Idea", "Building MVP", "Launch"].map((c, i) => (
                            <div key={c} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${i === 1 ? "border border-[#e7e3da] bg-white" : ""}`}>
                                <span className="w-6 font-mono text-[10px] text-[#5a5a60]">CH {i + 1}</span>
                                <span>{c}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 flex items-center gap-3 text-xs text-[#5a5a60]">
                        <Users className="h-3.5 w-3.5" /> 1,284 following
                    </div>
                </div>

                {/* Entries */}
                <div className="p-6">
                    <div className="mb-5 flex items-center justify-between">
                        <LabelMono>Chapter 2 · Building MVP</LabelMono>
                        <Chip tone="moss"><Circle className="h-2 w-2 fill-current" /> in progress</Chip>
                    </div>
                    <div className="space-y-5">
                        {ENTRIES.map((e) => (
                            <div key={e.title} className="grid grid-cols-[80px_1fr] gap-4">
                                <div className="pt-1 font-mono text-[11px] text-[#5a5a60]">{e.date}</div>
                                <div className="relative -ml-px border-l border-[#e7e3da] pl-4">
                                    <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-orange-600" />
                                    <div className="font-medium text-[#0e0e10]">{e.title}</div>
                                    <div className="mt-1 text-sm text-[#5a5a60]">{e.body}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </WindowFrame>
    );
};

const SectionHero = () => {
    return (
        <section className="relative min-h-screen overflow-hidden pt-28">
            <div className={`absolute inset-0 opacity-60 ${PAPER_GRAIN}`} />
            <div className="absolute inset-0">
                <BackgroundTimeline />
            </div>
            <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-24 text-center md:px-8 md:pt-20">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
                    <Chip tone="accent"><Sparkles className="h-3 w-3" /> Now in private beta</Chip>
                </motion.div>

                <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 }}
                    className={`${DISPLAY} mt-6 text-[clamp(44px,9vw,112px)] leading-[0.95] text-[#0e0e10]`}>
                    Your life is more <br /> than a <em className="text-orange-600 italic">feed.</em>
                </motion.h1>

                <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.25 }}
                    className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-[#5a5a60]">
                    Document your journey. Share your progress. Follow the stories that actually matter.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.4 }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-3">
                    <PrimaryButton to="/auth#signup">Get started</PrimaryButton>
                    <GhostButton to="#journeys">Explore journeys</GhostButton>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, ease, delay: 0.6 }}
                    className="mt-6 flex items-center justify-center gap-3 font-mono text-[12px] tracking-[0.18em] text-[#5a5a60] uppercase">
                    <span>Stories</span>
                    <span className="h-1 w-1 rounded-full bg-[#5a5a60]/40" />
                    <span>Friendships</span>
                    <span className="h-1 w-1 rounded-full bg-[#5a5a60]/40" />
                    <span>Progress</span>
                </motion.div>

                {/* Floating mockup */}
                <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.55 }}
                    className="relative mx-auto mt-20 max-w-4xl">
                    <HeroMockup />
                </motion.div>
            </div>
        </section>
    );
};

export default SectionHero;
