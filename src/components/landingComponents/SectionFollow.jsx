import { motion } from "motion/react";
import { DISPLAY, LabelMono, Reveal, WindowFrame, ease } from "./primitives";

const ENTRIES = [
    { t: "Passed JLPT N4", d: "A milestone I didn't think I'd hit this year.", milestone: true },
    { t: "Re-read all my old kanji notes", d: "Embarrassing and useful in equal measure." },
    { t: "First conversation, in Japanese", d: "Konbini staff. Two whole sentences. I'll take it." },
    { t: "Studied for 100 days straight", d: "" },
    { t: "Started", d: "" },
];

const SectionFollow = () => {
    return (
        <section id="stories" className="relative border-t border-[#e7e3da] px-5 py-32 md:px-8">
            <div className="mx-auto grid max-w-6xl items-start gap-16 md:grid-cols-[1fr_1.2fr]">
                <Reveal className="md:sticky md:top-32">
                    <LabelMono>Follow Stories</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-5xl leading-[1.05] md:text-6xl`}>
                        Follow journeys, <br /> not endless content.
                    </h2>
                    <p className="mt-6 max-w-md leading-relaxed text-[#5a5a60]">
                        Subscribe to a person's arc instead of their noise. New chapter? You'll know. Quiet week? That's fine too.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <WindowFrame title="learning japanese · ayaka">
                        <div className="p-8">
                            <div className={`${DISPLAY} mb-1 text-3xl`}>Learning Japanese</div>
                            <div className="text-sm text-[#5a5a60]">Day 211 · 2 chapters · 3 milestones this month</div>

                            <div className="relative mt-8 pl-8">
                                <div className="absolute top-2 bottom-2 left-2 w-px bg-[#e7e3da]" />
                                {ENTRIES.map((e, i) => (
                                    <motion.div key={e.t}
                                        initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-15% 0px" }}
                                        transition={{ delay: i * 0.12, ease }}
                                        className="relative pb-8 last:pb-0">
                                        <span className={`absolute top-1.5 -left-[26px] h-3 w-3 rounded-full ${e.milestone ? "bg-orange-600 ring-4 ring-orange-600/15" : "bg-[#0e0e10]"}`} />
                                        <div className="font-medium">{e.t}</div>
                                        {e.d && <div className="mt-1 text-sm text-[#5a5a60]">{e.d}</div>}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionFollow;
