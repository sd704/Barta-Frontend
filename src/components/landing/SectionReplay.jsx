import { useEffect, useRef, useState } from "react";
import { animate, motion, useAnimationControls, useInView, useMotionValue } from "motion/react";
import { Play } from "lucide-react";
import Button from "../common/Button";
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
        <section className="relative overflow-hidden border-t border-divider px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Journey replay</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                        Press play. <span className="italic">Watch the year unfold.</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1} className="mt-12">
                    <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-on-ink medium:p-12 expanded:p-16">
                        <div className="absolute inset-0 opacity-30">
                            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full text-accent">
                                <motion.path d="M 2 35 C 18 28, 22 14, 36 18 S 58 36, 68 22 S 86 12, 98 6"
                                    stroke="currentColor" strokeWidth="0.5" fill="none" strokeLinecap="round"
                                    initial={{ pathLength: 0 }} animate={controls} />
                            </svg>
                        </div>

                        <div className="relative flex flex-col items-start gap-12 expanded:flex-row expanded:items-end expanded:justify-between">
                            <div>
                                <LabelMono className="text-on-ink/60">Started July 2025</LabelMono>
                                <h3 className={`${DISPLAY} mt-3 text-4xl leading-none medium:text-5xl expanded:text-7xl`}>
                                    287 days <br /> of becoming.
                                </h3>
                                <div className="mt-12 flex max-w-lg flex-wrap gap-x-8 gap-y-6 medium:grid medium:grid-cols-3">
                                    {STATS.map((s) => (
                                        <div key={s.l}>
                                            <div className={`${DISPLAY} text-4xl text-accent medium:text-5xl`}><CountUp to={s.n} /></div>
                                            <div className="mt-1 font-mono text-xs tracking-widest text-on-ink/60 uppercase">{s.l}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <Button variant="raised" size="lg" onClick={play}
                                className="shadow-none hover:bg-accent hover:text-on-accent">
                                <Play className="size-4 fill-current" aria-hidden="true" />
                                {playing ? "Replaying…" : "Replay journey"}
                            </Button>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionReplay;
