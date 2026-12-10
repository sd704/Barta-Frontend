import { useState } from "react";
import { motion } from "motion/react";
import { Filter } from "lucide-react";
import { DISPLAY, LabelMono, Reveal, WindowFrame, ease } from "./primitives";

const ITEMS = [
    { kind: "friends", who: "Alex", what: "shared a new milestone", detail: "Closed our first 10 customers.", time: "2h", tag: "Milestone" },
    { kind: "journeys", who: "Sarah", what: "added a chapter", detail: "Day 41 · Kanji is starting to click.", time: "4h", tag: "Journey" },
    { kind: "posts", who: "Emma", what: "wrote a reflection", detail: "On finishing the messy first draft.", time: "6h", tag: "Post" },
    { kind: "milestones", who: "Michael", what: "hit a goal", detail: "30 days of training, unbroken.", time: "1d", tag: "Milestone" },
    { kind: "friends", who: "Jonas", what: "joined your friend", detail: "Now following each other.", time: "1d", tag: "Friend" },
    { kind: "journeys", who: "Ayaka", what: "started a new journey", detail: "Becoming a Better Listener.", time: "2d", tag: "Journey" },
];

const FILTERS = [
    { id: "all", label: "All" },
    { id: "friends", label: "Friends" },
    { id: "journeys", label: "Journeys" },
    { id: "posts", label: "Posts" },
    { id: "milestones", label: "Milestones" },
];

const SectionControlledFeed = () => {
    const [filter, setFilter] = useState("all");
    const visible = filter === "all" ? ITEMS : ITEMS.filter((i) => i.kind === filter);

    return (
        <section className="relative border-t border-[#e7e3da] bg-[#f1ece2]/30 px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <LabelMono>Your feed</LabelMono>
                        <h2 className={`${DISPLAY} mt-3 text-5xl leading-[1.05] md:text-6xl`}>
                            See what you chose <br /> <span className="italic">to follow.</span>
                        </h2>
                        <p className="mt-6 text-[#5a5a60]">No recommendations. No engagement tricks. No fighting an algorithm.</p>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="mx-auto mt-12 max-w-2xl">
                        <WindowFrame title="feed / curated by you">
                            <div className="p-5">
                                <div className="flex flex-wrap items-center gap-2 border-b border-[#e7e3da] pb-4">
                                    <Filter className="h-3.5 w-3.5 text-[#5a5a60]" />
                                    {FILTERS.map((f) => (
                                        <button key={f.id} type="button" onClick={() => setFilter(f.id)}
                                            className={`relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${filter === f.id ? "text-[#faf8f4]" : "text-[#5a5a60] hover:text-[#0e0e10]"}`}>
                                            {filter === f.id && (
                                                <motion.span layoutId="feed-pill" className="absolute inset-0 rounded-full bg-[#0e0e10]"
                                                    transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                                            )}
                                            <span className="relative">{f.label}</span>
                                        </button>
                                    ))}
                                </div>

                                <motion.div layout className="mt-4 space-y-2">
                                    {visible.map((item, i) => (
                                        <motion.div key={item.who + item.detail} layout
                                            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.35, ease, delay: i * 0.04 }}
                                            className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#f1ece2]/60">
                                            <div className="h-9 w-9 shrink-0 rounded-full bg-linear-to-br from-orange-600 to-amber-300" />
                                            <div className="min-w-0 flex-1">
                                                <div className="text-sm">
                                                    <span className="font-medium">{item.who}</span>{" "}
                                                    <span className="text-[#5a5a60]">{item.what}</span>
                                                </div>
                                                <div className="mt-0.5 truncate text-xs text-[#5a5a60]">{item.detail}</div>
                                            </div>
                                            <div className="flex shrink-0 flex-col items-end gap-1">
                                                <span className="font-mono text-[10px] tracking-wider text-[#5a5a60] uppercase">{item.tag}</span>
                                                <span className="font-mono text-[11px] text-[#5a5a60]">{item.time}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        </WindowFrame>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionControlledFeed;
