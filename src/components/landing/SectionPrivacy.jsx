import { useState } from "react";
import { motion } from "motion/react";
import { Globe2, Lock, Users } from "lucide-react";
import Segmented from "../common/Segmented";
import cn from "../../utils/cn";
import { DISPLAY, LabelMono, Reveal, WindowFrame } from "./primitives";

const OPTIONS = [
    { value: "public", Icon: Globe2, label: "Public", desc: "Anyone can read." },
    { value: "friends", Icon: Users, label: "Friends", desc: "People you trust." },
    { value: "private", Icon: Lock, label: "Private", desc: "Just for you." },
];

const SectionPrivacy = () => {
    const [active, setActive] = useState("friends");
    return (
        <section id="privacy" className="relative border-t border-divider bg-divider/30 px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Privacy controls</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                        Every entry belongs <span className="italic">exactly where you want it.</span>
                    </h2>
                </Reveal>

                <div className="mt-12 grid items-start gap-8 expanded:grid-cols-2">
                    {/* Entry demo: the entry form's visibility field */}
                    <Reveal>
                        <WindowFrame title="new entry">
                            <div className="p-6 medium:p-8">
                                <LabelMono>Chapter 2 · Day 41</LabelMono>
                                <h3 className={`${DISPLAY} mt-2 text-3xl leading-tight`}>A quiet thought I'm not ready to share.</h3>
                                <p className="mt-4 text-sm leading-relaxed text-muted">
                                    The honest version of today. Some of it is for everyone. Some of it is for me.
                                </p>
                                <div className="mt-6">
                                    <span className="label mb-2 block">Visibility</span>
                                    <Segmented options={OPTIONS} value={active} onChange={setActive} label="Visibility" />
                                </div>
                            </div>
                        </WindowFrame>
                    </Reveal>

                    {/* Cards */}
                    <div className="grid gap-4">
                        {OPTIONS.map(({ value, Icon, label, desc }, i) => (
                            <Reveal key={value} delay={i * 0.08}>
                                <motion.div animate={{ y: active === value ? -3 : 0 }}
                                    className={cn("flex items-start gap-4 rounded-2xl border bg-card p-5 transition-shadow duration-300",
                                        active === value ? "border-accent/40 shadow-lift" : "border-divider shadow-none")}>
                                    <div className={cn("grid size-11 place-items-center rounded-xl", active === value ? "bg-accent/15 text-accent" : "bg-divider text-ink")}>
                                        <Icon className="size-5" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <div className={`${DISPLAY} text-2xl`}>{label}</div>
                                        <div className="mt-1 text-sm text-muted">{desc}</div>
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
