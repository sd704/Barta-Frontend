import { useEffect, useRef, useState } from "react";
import { animate, motion, useAnimationControls, useInView, useMotionValue } from "motion/react";
import { Play } from "lucide-react";
import { DISPLAY, LabelMono, Reveal, ease } from "./primitives";

const STATS = [
    { n: 84, l: "Entries" },
    { n: 17, l: "Milestones" },
    { n: 287, l: "Days" },
];

// Counts up once, when it scrolls into view
const CountUp = ({ to, suffix = "" }) => {
    const mv = useMotionValue(0);
    const [val, setVal] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-15% 0px" });
    useEffect(() => {
        if (!inView) return;
        const c = animate(mv, to, { duration: 2, ease });
        const unsub = mv.on("change", (v) => setVal(Math.round(v)));
        return () => { c.stop(); unsub(); };
    }, [inView, to, mv]);
    return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
};

const SectionReplay = () => {
    const controls = useAnimationControls();
    const [playing, setPlaying] = useState(false);
    const play = async () => {
        setPlaying(true);
        await controls.start({ pathLength: 0, transition: { duration: 0 } });
        await controls.start({ pathLength: 1, transition: { duration: 3.2, ease } });
        setPlaying(false);
    };

    return (
        <section className="relative overflow-hidden border-t border-[#e7e3da] px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Journey replay</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-5xl leading-[1.05] md:text-6xl`}>
                        Press play. <span className="italic">Watch the year unfold.</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1} className="mt-12">
                    <div className="relative overflow-hidden rounded-3xl bg-[#0e0e10] p-10 text-[#faf8f4] md:p-16">
                        <div className="absolute inset-0 opacity-30">
                            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full">
                                <motion.path d="M 2 35 C 18 28, 22 14, 36 18 S 58 36, 68 22 S 86 12, 98 6"
                                    stroke="#ea580c" strokeWidth="0.5" fill="none" strokeLinecap="round"
                                    initial={{ pathLength: 0 }} animate={controls} />
                            </svg>
                        </div>

                        <div className="relative grid items-end gap-10 md:grid-cols-[1fr_auto]">
                            <div>
                                <LabelMono className="text-[#faf8f4]/60">Started July 2025</LabelMono>
                                <h3 className={`${DISPLAY} mt-3 text-5xl leading-[0.95] md:text-7xl`}>
                                    287 days <br /> of becoming.
                                </h3>
                                <div className="mt-10 grid max-w-lg grid-cols-3 gap-8">
                                    {STATS.map((s) => (
                                        <div key={s.l}>
                                            <div className={`${DISPLAY} text-5xl text-orange-600`}><CountUp to={s.n} /></div>
                                            <div className="mt-1 font-mono text-xs tracking-widest text-[#faf8f4]/60 uppercase">{s.l}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button type="button" onClick={play}
                                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#faf8f4] px-6 py-4 text-sm font-medium text-[#0e0e10] transition-colors hover:bg-orange-600 hover:text-white">
                                <Play className="h-4 w-4 fill-current" />
                                {playing ? "Replaying…" : "Replay journey"}
                            </button>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionReplay;
