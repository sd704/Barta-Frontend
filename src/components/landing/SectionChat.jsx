import { motion } from "motion/react";
import { DISPLAY, LabelMono, Reveal, WindowFrame } from "./primitives";

const MESSAGES = [
    { from: "them", text: "Read your latest chapter. The bit about the messy first draft hit." },
    { from: "me", text: "Thanks. Honestly didn't want to publish it." },
    { from: "them", text: "Have you seen this one? You'd love it." },
    { from: "them", journey: { title: "Becoming an Artist", emoji: "🎨", progress: 33 } },
    { from: "me", text: "Subscribing now." },
];

const SectionChat = () => {
    return (
        <section className="relative border-t border-[#e7e3da] px-5 py-32 md:px-8">
            <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
                <Reveal>
                    <LabelMono>Conversations</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-5xl leading-[1.05] md:text-6xl`}>
                        Conversations beyond <br /> <span className="italic">comments.</span>
                    </h2>
                    <p className="mt-6 max-w-md leading-relaxed text-[#5a5a60]">
                        When a comment isn't enough, continue the conversation privately. Real relationships, not endless scrolling.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <WindowFrame title="ayaka · online">
                        <div className="space-y-3 p-6">
                            {MESSAGES.map((m, i) =>
                                m.journey ? (
                                    <motion.div key={i} whileHover={{ y: -2 }} className="max-w-[80%] self-start rounded-2xl border border-[#e7e3da] bg-[#faf8f4] p-3">
                                        <div className="flex items-center gap-3">
                                            <div className="grid h-10 w-10 place-items-center rounded-lg bg-linear-to-br from-amber-100 to-orange-100 text-lg">{m.journey.emoji}</div>
                                            <div>
                                                <div className="text-sm font-medium">{m.journey.title}</div>
                                                <div className="text-xs text-[#5a5a60]">Journey · {m.journey.progress}% complete</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                                        <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${m.from === "me" ? "bg-[#0e0e10] text-[#faf8f4]" : "bg-[#f1ece2] text-[#0e0e10]"}`}>
                                            {m.text}
                                        </div>
                                    </div>
                                )
                            )}
                            <div className="flex items-center gap-1 pt-1 pl-1">
                                {[0, 1, 2].map((d) => (
                                    <motion.span key={d} animate={{ y: [0, -3, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                                        className="h-1.5 w-1.5 rounded-full bg-[#5a5a60]/60" />
                                ))}
                                <span className="ml-2 font-mono text-[11px] text-[#5a5a60]">typing</span>
                            </div>
                        </div>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionChat;
