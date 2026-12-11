import { motion } from "motion/react";
import { DISPLAY, LabelMono, Reveal, ease } from "./primitives";

const PEOPLE = [
    { name: "Alex", journey: "Building a Startup", emoji: "🚀", x: "8%", y: "12%", delay: 0 },
    { name: "Sarah", journey: "Learning Japanese", emoji: "🗾", x: "62%", y: "4%", delay: 0.4 },
    { name: "Michael", journey: "Fitness Journey", emoji: "💪", x: "72%", y: "58%", delay: 0.8 },
    { name: "Emma", journey: "Writing a Book", emoji: "📖", x: "4%", y: "62%", delay: 1.2 },
];

const MESSAGES = [
    { text: "Congratulations on your launch!", top: "30%", left: "38%", delay: 1.6 },
    { text: "How did you solve this problem?", top: "62%", left: "30%", delay: 2.4 },
    { text: "This inspired me to start my own journey.", top: "14%", left: "30%", delay: 3.2 },
];

const LINES = [
    ["18", "20", "70", "12"],
    ["70", "12", "78", "64"],
    ["78", "64", "14", "70"],
    ["14", "70", "18", "20"],
    ["18", "20", "78", "64"],
];

const SectionConnections = () => {
    return (
        <section className="relative overflow-hidden border-t border-[#e7e3da] px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <LabelMono>Connections</LabelMono>
                        <h2 className={`${DISPLAY} mt-3 text-5xl leading-[1.05] md:text-6xl`}>
                            People matter <span className="italic">too.</span>
                        </h2>
                        <p className="mt-6 text-[#5a5a60]">Journeys are better when shared with the right people.</p>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="relative mt-16 h-[480px] overflow-hidden rounded-3xl border border-[#e7e3da] bg-[#f1ece2]/30 md:h-[520px]">
                        {/* connection lines */}
                        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                            {LINES.map(([x1, y1, x2, y2], i) => (
                                <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                                    stroke="rgba(234,88,12,0.35)" strokeWidth="0.18" strokeDasharray="0.6 0.6"
                                    initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }}
                                    transition={{ duration: 1.4, delay: 0.4 + i * 0.2, ease }} />
                            ))}
                        </svg>

                        {/* people cards */}
                        {PEOPLE.map((p) => (
                            <motion.div key={p.name}
                                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                transition={{ duration: 0.7, ease, delay: 0.2 + p.delay * 0.15 }}
                                style={{ left: p.x, top: p.y }} className="absolute">
                                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + p.delay, repeat: Infinity, ease, delay: p.delay }}
                                    className="flex w-[200px] items-center gap-3 rounded-2xl border border-[#e7e3da] bg-white p-4 shadow-[0_18px_40px_-24px_rgba(14,14,16,0.25)]">
                                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br from-amber-100 to-orange-100 text-xl">{p.emoji}</div>
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-medium">{p.name}</div>
                                        <div className="truncate text-[11px] text-[#5a5a60]">{p.journey}</div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}

                        {/* floating comment bubbles */}
                        {MESSAGES.map((m, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 8, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
                                transition={{ duration: 0.7, ease, delay: m.delay * 0.4 }}
                                style={{ top: m.top, left: m.left }} className="absolute max-w-[240px]">
                                <div className="rounded-2xl rounded-bl-sm bg-[#0e0e10] px-4 py-2.5 text-sm leading-snug text-[#faf8f4] shadow-[0_18px_40px_-22px_rgba(14,14,16,0.5)]">
                                    {m.text}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Reveal>

                <Reveal delay={0.2}>
                    <p className="mx-auto mt-10 max-w-xl text-center text-sm text-[#5a5a60]">
                        Supportive community. Meaningful conversations. Shared growth — not vanity metrics.
                    </p>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionConnections;
