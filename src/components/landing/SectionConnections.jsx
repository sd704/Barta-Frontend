import { motion } from "motion/react";
import MessageBubble from "../chat/MessageBubble";
import TactileButton from "../connections/TactileButton";
import { CONNECTION_ACTIONS } from "../../utils/connectionConfig";
import { DISPLAY, LabelMono, Reveal, StaticDemo, ease } from "./primitives";

const PEOPLE = [
    { name: "Alex", journey: "Building a Startup", emoji: "🚀", x: "4%", y: "8%", delay: 0 },
    { name: "Sarah", journey: "Learning Japanese", emoji: "🗾", x: "64%", y: "4%", delay: 0.4 },
    { name: "Michael", journey: "Fitness Journey", emoji: "💪", x: "66%", y: "66%", delay: 0.8 },
    { name: "Emma", journey: "Writing a Book", emoji: "📖", x: "2%", y: "72%", delay: 1.2 },
];

const MESSAGES = [
    { text: "Congratulations on your launch!", top: "32%", left: "38%", delay: 1.6 },
    { text: "How did you solve this problem?", top: "58%", left: "34%", delay: 2.4 },
    { text: "This inspired me to start my own journey.", top: "10%", left: "36%", delay: 3.2 },
];

// Card centres, in the 0-100 viewBox of the stage
const LINES = [
    ["19", "17", "79", "13"],
    ["79", "13", "81", "75"],
    ["81", "75", "17", "81"],
    ["17", "81", "19", "17"],
    ["19", "17", "81", "75"],
];

const SectionConnections = () => {
    return (
        <section className="relative overflow-hidden border-t border-divider px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <LabelMono>Connections</LabelMono>
                        <h2 className={`${DISPLAY} mt-3 text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                            People matter <span className="italic">too.</span>
                        </h2>
                        <p className="mt-6 text-muted">Journeys are better when shared with the right people.</p>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    {/* Static copies of People cards and chat bubbles: scattered on a stage from expanded up, a plain list below */}
                    <StaticDemo className="relative mt-16 flex flex-col gap-4 overflow-hidden rounded-3xl border border-divider bg-divider/30 p-4 medium:p-6 expanded:block expanded:h-130 expanded:p-0 expanded:[zoom:0.8] large:[zoom:1]">
                        {/* connection lines */}
                        <svg className="absolute inset-0 hidden h-full w-full text-accent/35 expanded:block" preserveAspectRatio="none" viewBox="0 0 100 100">
                            {LINES.map(([x1, y1, x2, y2], i) => (
                                <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                                    stroke="currentColor" strokeWidth="0.18" strokeDasharray="0.6 0.6"
                                    initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }}
                                    transition={{ duration: 1.4, delay: 0.4 + i * 0.2, ease }} />
                            ))}
                        </svg>

                        {/* people cards (the People page's UserCard) */}
                        <div className="grid gap-4 medium:grid-cols-2 expanded:contents">
                            {PEOPLE.map((p) => (
                                <motion.div key={p.name}
                                    initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                    transition={{ duration: 0.7, ease, delay: 0.2 + p.delay * 0.15 }}
                                    style={{ "--x": p.x, "--y": p.y }} className="expanded:absolute expanded:top-(--y) expanded:left-(--x)">
                                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + p.delay, repeat: Infinity, ease, delay: p.delay }}
                                        className="flex w-full items-center gap-4 rounded-2xl bg-page p-5 shadow-raised-sm expanded:w-88">
                                        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full text-xl shadow-inset">{p.emoji}</div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate font-mono text-sm font-bold text-ink">{p.name}</h3>
                                            <p className="truncate font-mono text-xs text-muted">{p.journey}</p>
                                        </div>
                                        <TactileButton label={CONNECTION_ACTIONS.connect.label} icon={CONNECTION_ACTIONS.connect.icon} variant="primary" />
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>

                        {/* floating chat bubbles */}
                        <div className="flex flex-col items-end expanded:contents">
                            {MESSAGES.map((m, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, y: 8, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
                                    transition={{ duration: 0.7, ease, delay: m.delay * 0.4 }}
                                    style={{ "--top": m.top, "--left": m.left }} className="w-72 max-w-full expanded:absolute expanded:top-(--top) expanded:left-(--left)">
                                    <MessageBubble text={m.text} isSent isRead />
                                </motion.div>
                            ))}
                        </div>
                    </StaticDemo>
                </Reveal>

                <Reveal delay={0.2}>
                    <p className="mx-auto mt-12 max-w-xl text-center text-sm text-muted">
                        Supportive community. Meaningful conversations. Shared growth — not vanity metrics.
                    </p>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionConnections;
