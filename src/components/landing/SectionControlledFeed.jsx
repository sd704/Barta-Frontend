import { useState } from "react";
import { motion } from "motion/react";
import { Filter } from "lucide-react";
import Segmented from "../common/Segmented";
import SoftCard from "../common/SoftCard";
import { DISPLAY, LabelMono, Reveal, StaticDemo, WindowFrame, ease } from "./primitives";

const ITEMS = [
    { kind: "friends", who: "Alex", what: "shared a new milestone", detail: "Closed our first 10 customers.", time: "2h", tag: "Milestone" },
    { kind: "journeys", who: "Sarah", what: "added a chapter", detail: "Day 41 · Kanji is starting to click.", time: "4h", tag: "Journey" },
    { kind: "posts", who: "Emma", what: "wrote a reflection", detail: "On finishing the messy first draft.", time: "6h", tag: "Post" },
    { kind: "milestones", who: "Michael", what: "hit a goal", detail: "30 days of training, unbroken.", time: "1d", tag: "Milestone" },
    { kind: "friends", who: "Jonas", what: "joined your friend", detail: "Now following each other.", time: "1d", tag: "Friend" },
    { kind: "journeys", who: "Ayaka", what: "started a new journey", detail: "Becoming a Better Listener.", time: "2d", tag: "Journey" },
];

const FILTERS = [
    { value: "all", label: "All" },
    { value: "friends", label: "Friends" },
    { value: "journeys", label: "Journeys" },
    { value: "posts", label: "Posts" },
    { value: "milestones", label: "Milestones" },
];

const SectionControlledFeed = () => {
    const [filter, setFilter] = useState("all");
    const visible = filter === "all" ? ITEMS : ITEMS.filter((i) => i.kind === filter);

    return (
        <section className="relative border-t border-divider bg-divider/30 px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <LabelMono>Your feed</LabelMono>
                        <h2 className={`${DISPLAY} mt-3 text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                            See what you chose <br /> <span className="italic">to follow.</span>
                        </h2>
                        <p className="mt-6 text-muted">No recommendations. No engagement tricks. No fighting an algorithm.</p>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="mx-auto mt-12 max-w-2xl">
                        <WindowFrame title="feed / curated by you">
                            <div className="p-6 medium:p-8">
                                <div className="flex flex-wrap items-center gap-3 border-b border-divider pb-4">
                                    <Filter className="size-3.5 text-muted" aria-hidden="true" />
                                    <Segmented options={FILTERS} value={filter} onChange={setFilter} label="Feed filter" />
                                </div>

                                <StaticDemo className="mt-4">
                                    <motion.div layout className="flex flex-col gap-3">
                                        {visible.map((item, i) => (
                                            <motion.div key={item.who + item.detail} layout
                                                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.35, ease, delay: i * 0.04 }}>
                                                <SoftCard size="sm" className="flex items-start gap-3">
                                                    <div className="size-9 shrink-0 rounded-full bg-linear-to-br from-orange-600 to-amber-300" />
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-sm">
                                                            <span className="font-medium text-ink">{item.who}</span>{" "}
                                                            <span className="text-ink-2">{item.what}</span>
                                                        </p>
                                                        <p className="mt-1 truncate text-xs text-muted">{item.detail}</p>
                                                    </div>
                                                    <div className="flex shrink-0 flex-col items-end gap-1">
                                                        <span className="micro tracking-widest">{item.tag}</span>
                                                        <span className="micro tracking-widest">{item.time}</span>
                                                    </div>
                                                </SoftCard>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                </StaticDemo>
                            </div>
                        </WindowFrame>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionControlledFeed;
