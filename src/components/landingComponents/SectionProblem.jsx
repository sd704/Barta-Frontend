import { motion } from "motion/react";
import { DISPLAY, LabelMono, Reveal, ease } from "./primitives";

// Feed cards that rise from the bottom of the box, drift up and fade out.
// The track is clipped (overflow-hidden) and sits below the text, so cards never overlap it.
const FEED_CARDS = 4;
const CYCLE = 6;
const FeedCard = ({ i }) => {
    const loop = { duration: CYCLE, repeat: Infinity, ease: "linear", delay: i * (CYCLE / FEED_CARDS) };
    return (
        <motion.div
            className="absolute right-0 bottom-0 left-0 rounded-xl border border-[#e7e3da] bg-[#f1ece2] p-3"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: [80, -260], opacity: [0, 1, 1, 0] }}
            transition={{ y: loop, opacity: { ...loop, times: [0, 0.15, 0.75, 1] } }}
        >
            <div className="mb-2 h-2 w-1/3 rounded bg-[#e7e3da]" />
            <div className="h-2 w-2/3 rounded bg-[#e7e3da]" />
        </motion.div>
    );
};
const SectionProblem = () => {
    return (
        <section className="relative border-t border-[#e7e3da] px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>The Problem</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-2xl text-5xl leading-[1.05] md:text-6xl`}>
                        Feeds forget. <span className="text-[#5a5a60] italic">Journeys remember.</span>
                    </h2>
                </Reveal>

                <div className="mt-16 grid gap-6 md:grid-cols-2">
                    {/* Traditional */}
                    <Reveal className="relative h-[480px] overflow-hidden rounded-2xl border border-[#e7e3da] bg-white p-8">
                        <LabelMono>Traditional Social Media</LabelMono>
                        <h3 className={`${DISPLAY} mt-2 text-3xl`}>A feed that forgets you</h3>
                        <ul className="mt-6 space-y-2 text-sm text-[#5a5a60]">
                            <li>· Infinite scroll</li>
                            <li>· Posts disappear</li>
                            <li>· Algorithm decides visibility</li>
                            <li>· Engagement chasing</li>
                        </ul>
                        <div className="absolute inset-x-8 top-64 bottom-0 overflow-hidden">
                            {Array.from({ length: FEED_CARDS }, (_, i) => i).map((i) => <FeedCard key={i} i={i} />)}
                        </div>
                    </Reveal>

                    {/* Barta */}
                    <Reveal delay={0.15} className="relative h-[480px] overflow-hidden rounded-2xl bg-[#0e0e10] p-8 text-[#faf8f4]">
                        <LabelMono className="text-[#faf8f4]/60">Barta</LabelMono>
                        <h3 className={`${DISPLAY} mt-2 text-3xl`}>A timeline that stays</h3>
                        <ul className="mt-6 space-y-2 text-sm text-[#faf8f4]/70">
                            <li>· Stories evolve over time</li>
                            <li>· Progress is visible</li>
                            <li>· Followers follow journeys</li>
                            <li>· You control your feed</li>
                        </ul>
                        <div className="absolute top-24 right-10 bottom-8 w-px bg-[#faf8f4]/15">
                            {[0, 1, 2, 3, 4].map((i) => (
                                <motion.span key={i}
                                    initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
                                    transition={{ delay: 0.3 + i * 0.25, ease }}
                                    className="absolute -left-[5px] h-2.5 w-2.5 rounded-full bg-orange-600"
                                    style={{ top: `${i * 22}%` }} />
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default SectionProblem;
