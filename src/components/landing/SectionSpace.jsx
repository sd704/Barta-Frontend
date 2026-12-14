import { useState } from "react";
import { motion } from "motion/react";
import { Bell, EyeOff, Globe2, Lock, MessageCircle, Shield, UserMinus, Users } from "lucide-react";
import Segmented from "../common/Segmented";
import SoftCard from "../common/SoftCard";
import Toggle from "../newJournal/Toggle";
import { DISPLAY, LabelMono, Reveal, WindowFrame, ease } from "./primitives";

const VISIBILITIES = [
    { value: "public", Icon: Globe2, label: "Public", emoji: "🌍", title: "Building a Startup", desc: "Open to the world." },
    { value: "friends", Icon: Users, label: "Friends", emoji: "👥", title: "Personal Reflections", desc: "Only people you trust." },
    { value: "private", Icon: Lock, label: "Private", emoji: "🔒", title: "Daily Journal", desc: "For your eyes only." },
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
    const [enabled, setEnabled] = useState({ "Control comments": true, "Mute notifications": true });
    const current = VISIBILITIES.find((v) => v.value === active);

    return (
        <section className="relative border-t border-divider px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div className="max-w-2xl">
                        <LabelMono>Your space, your rules</LabelMono>
                        <h2 className={`${DISPLAY} mt-3 text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                            You decide who <br /> <span className="italic">gets access.</span>
                        </h2>
                        <p className="mt-6 text-muted">Share openly. Share with friends. Or keep it entirely private.</p>
                    </div>
                </Reveal>

                <div className="mt-12 grid items-start gap-8 expanded:grid-cols-2">
                    <Reveal>
                        <WindowFrame title={`journal · ${current.label.toLowerCase()}`}>
                            <div className="min-h-80 p-6 medium:p-8">
                                <div className="flex items-center justify-between">
                                    <LabelMono>Visibility</LabelMono>
                                    {/* Same look as the app's visibility pill: page-grey with a border, to set it apart from other info */}
                                    <motion.span key={current.value} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                                        className="inline-flex h-7 items-center gap-1.5 rounded-full border border-divider bg-page px-3 font-mono text-xs text-muted select-none">
                                        <current.Icon className="size-3" aria-hidden="true" /> {current.label}
                                    </motion.span>
                                </div>
                                <motion.h3 key={`${current.value}-t`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
                                    className={`${DISPLAY} mt-3 text-3xl leading-tight`}>
                                    {current.title}
                                </motion.h3>
                                <motion.p key={`${current.value}-d`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease, delay: 0.1 }}
                                    className="mt-3 text-sm leading-relaxed text-muted">
                                    {current.desc}
                                </motion.p>

                                <Segmented options={VISIBILITIES} value={active} onChange={setActive} label="Visibility" className="mt-8" />
                            </div>
                        </WindowFrame>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <SoftCard size="lg">
                            <LabelMono>Personal boundaries</LabelMono>
                            <h3 className={`${DISPLAY} mt-2 text-2xl leading-tight`}>Healthy communities start with control and respect.</h3>
                            <div className="mt-6 @container">
                                <div className="grid gap-3 @md:grid-cols-2">
                                    {BOUNDARIES.map(({ Icon, label }, i) => (
                                        <motion.div key={label}
                                            initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                            transition={{ duration: 0.5, ease, delay: i * 0.06 }}
                                            className="flex items-center gap-3 rounded-xl border border-divider bg-divider/40 px-3 py-2">
                                            <div className="grid size-8 shrink-0 place-items-center rounded-xl border border-divider bg-card text-ink">
                                                <Icon className="size-3.5" aria-hidden="true" />
                                            </div>
                                            <span className="min-w-0 flex-1 text-sm">{label}</span>
                                            <Toggle checked={!!enabled[label]} label={label}
                                                onChange={(on) => setEnabled((s) => ({ ...s, [label]: on }))} />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </SoftCard>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default SectionSpace;
