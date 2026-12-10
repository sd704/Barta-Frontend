import { useState } from "react";
import { motion } from "motion/react";
import { Bell, EyeOff, Globe2, Lock, MessageCircle, Shield, UserMinus, Users } from "lucide-react";
import { DISPLAY, LabelMono, Reveal, WindowFrame, ease } from "./primitives";

const VISIBILITIES = [
    { id: "public", Icon: Globe2, label: "Public", emoji: "🌍", title: "Building a Startup", desc: "Open to the world." },
    { id: "friends", Icon: Users, label: "Friends", emoji: "👥", title: "Personal Reflections", desc: "Only people you trust." },
    { id: "private", Icon: Lock, label: "Private", emoji: "🔒", title: "Daily Journal", desc: "For your eyes only." },
];

const BOUNDARIES = [
    { Icon: Shield, label: "Block user" },
    { Icon: UserMinus, label: "Remove connection" },
    { Icon: EyeOff, label: "Hide journey" },
    { Icon: MessageCircle, label: "Control comments" },
    { Icon: Bell, label: "Mute notifications" },
];

const SectionSpace = () => {
    const [active, setActive] = useState("friends");
    const current = VISIBILITIES.find((v) => v.id === active);

    return (
        <section className="relative border-t border-[#e7e3da] px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div className="max-w-2xl">
                        <LabelMono>Your space, your rules</LabelMono>
                        <h2 className={`${DISPLAY} mt-3 text-5xl leading-[1.05] md:text-6xl`}>
                            You decide who <br /> <span className="italic">gets access.</span>
                        </h2>
                        <p className="mt-6 text-[#5a5a60]">Share openly. Share with friends. Or keep it entirely private.</p>
                    </div>
                </Reveal>

                <div className="mt-14 grid items-start gap-10 md:grid-cols-[1.1fr_1fr]">
                    <Reveal>
                        <WindowFrame title={`journal · ${current.label.toLowerCase()}`}>
                            <div className="min-h-[320px] p-7">
                                <div className="flex items-center justify-between">
                                    <LabelMono>Visibility</LabelMono>
                                    <motion.span key={current.id} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-xs text-[#5a5a60]">
                                        {current.emoji} {current.label}
                                    </motion.span>
                                </div>
                                <motion.h3 key={`${current.id}-t`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
                                    className={`${DISPLAY} mt-3 text-3xl leading-tight`}>
                                    {current.title}
                                </motion.h3>
                                <motion.p key={`${current.id}-d`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease, delay: 0.1 }}
                                    className="mt-3 text-sm leading-relaxed text-[#5a5a60]">
                                    {current.desc}
                                </motion.p>

                                <div className="mt-8 inline-flex rounded-full border border-[#e7e3da] bg-[#f1ece2]/60 p-1">
                                    {VISIBILITIES.map(({ id, Icon, label }) => (
                                        <button key={id} type="button" onClick={() => setActive(id)}
                                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${active === id ? "text-[#faf8f4]" : "text-[#5a5a60]"}`}>
                                            {active === id && (
                                                <motion.span layoutId="space-pill" className="absolute inset-0 rounded-full bg-[#0e0e10]"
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

                    <Reveal delay={0.1}>
                        <div className="rounded-2xl border border-[#e7e3da] bg-white p-6">
                            <LabelMono>Personal boundaries</LabelMono>
                            <h3 className={`${DISPLAY} mt-2 text-2xl leading-tight`}>Healthy communities start with control and respect.</h3>
                            <div className="mt-5 grid gap-2 sm:grid-cols-2">
                                {BOUNDARIES.map(({ Icon, label }, i) => (
                                    <motion.div key={label}
                                        initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                        transition={{ duration: 0.5, ease, delay: i * 0.06 }}
                                        className="flex items-center gap-3 rounded-xl border border-[#e7e3da] bg-[#f1ece2]/40 px-3 py-2.5">
                                        <div className="grid h-8 w-8 place-items-center rounded-lg border border-[#e7e3da] bg-[#faf8f4] text-[#0e0e10]">
                                            <Icon className="h-3.5 w-3.5" />
                                        </div>
                                        <span className="text-sm">{label}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default SectionSpace;
