import { useState } from "react";
import { motion } from "motion/react";
import { Globe2, Lock, Users } from "lucide-react";
import { DISPLAY, LabelMono, Reveal, WindowFrame } from "./primitives";

const OPTIONS = [
    { id: "public", Icon: Globe2, label: "Public", desc: "Anyone can read." },
    { id: "friends", Icon: Users, label: "Friends", desc: "People you trust." },
    { id: "private", Icon: Lock, label: "Private", desc: "Just for you." },
];

const SectionPrivacy = () => {
    const [active, setActive] = useState("friends");
    return (
        <section id="privacy" className="relative border-t border-[#e7e3da] bg-[#f1ece2]/30 px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Privacy controls</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-5xl leading-[1.05] md:text-6xl`}>
                        Every entry belongs <span className="italic">exactly where you want it.</span>
                    </h2>
                </Reveal>

                <div className="mt-14 grid items-start gap-10 md:grid-cols-[1.1fr_1fr]">
                    {/* Entry demo */}
                    <Reveal>
                        <WindowFrame title="new entry">
                            <div className="p-7">
                                <LabelMono>Chapter 2 · Day 41</LabelMono>
                                <h3 className={`${DISPLAY} mt-2 text-3xl leading-tight`}>A quiet thought I'm not ready to share.</h3>
                                <p className="mt-4 text-sm leading-relaxed text-[#5a5a60]">
                                    The honest version of today. Some of it is for everyone. Some of it is for me.
                                </p>
                                <div className="mt-6 inline-flex rounded-full border border-[#e7e3da] bg-[#faf8f4] p-1">
                                    {OPTIONS.map(({ id, Icon, label }) => (
                                        <button key={id} type="button" onClick={() => setActive(id)}
                                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${active === id ? "text-[#faf8f4]" : "text-[#5a5a60]"}`}>
                                            {active === id && (
                                                <motion.span layoutId="privacy-pill" className="absolute inset-0 rounded-full bg-[#0e0e10]"
                                                    transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                                            )}
                                            <Icon className="relative h-3 w-3" />
                                            <span className="relative">{label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </WindowFrame>
                    </Reveal>

                    {/* Cards */}
                    <div className="grid gap-4">
                        {OPTIONS.map(({ id, Icon, label, desc }, i) => (
                            <Reveal key={id} delay={i * 0.08}>
                                <motion.div
                                    animate={active === id ? { y: -3, boxShadow: "0 20px 50px -20px rgba(234,88,12,0.4)" } : { y: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" }}
                                    className={`flex items-start gap-4 rounded-2xl border bg-white p-6 ${active === id ? "border-orange-600/40" : "border-[#e7e3da]"}`}>
                                    <div className={`grid h-11 w-11 place-items-center rounded-xl ${active === id ? "bg-orange-600/15 text-orange-600" : "bg-[#f1ece2] text-[#0e0e10]"}`}>
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className={`${DISPLAY} text-2xl`}>{label}</div>
                                        <div className="mt-1 text-sm text-[#5a5a60]">{desc}</div>
                                    </div>
                                </motion.div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SectionPrivacy;
