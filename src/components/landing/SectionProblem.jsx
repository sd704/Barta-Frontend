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
            className="absolute right-0 bottom-0 left-0 rounded-xl border border-divider bg-divider/50 p-3"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: [80, -260], opacity: [0, 1, 1, 0] }}
            transition={{ y: loop, opacity: { ...loop, times: [0, 0.15, 0.75, 1] } }}
        >
            <div className="mb-2 h-2 w-1/3 rounded-full bg-divider" />
            <div className="h-2 w-2/3 rounded-full bg-divider" />
        </motion.div>
    );
};
const SectionProblem = () => {
    return (
        <section className="relative border-t border-divider px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>The Problem</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-2xl text-4xl medium:text-5xl expanded:text-6xl`}>
                        Feeds forget. <span className="text-muted italic">Journeys remember.</span>
                    </h2>
                </Reveal>

                <div className="mt-16 grid gap-6 expanded:grid-cols-2">
                    {/* Traditional */}
                    <Reveal className="relative h-120 overflow-hidden rounded-2xl border border-divider bg-card p-6 medium:p-8">
                        <LabelMono>Traditional Social Media</LabelMono>
                        <h3 className={`${DISPLAY} mt-2 text-3xl`}>A feed that forgets you</h3>
                        <ul className="mt-6 space-y-2 text-sm text-muted">
                            <li>· Infinite scroll</li>
                            <li>· Posts disappear</li>
                            <li>· Algorithm decides visibility</li>
                            <li>· Engagement chasing</li>
                        </ul>
                        <div className="absolute inset-x-6 top-64 bottom-0 overflow-hidden medium:inset-x-8">
                            {Array.from({ length: FEED_CARDS }, (_, i) => i).map((i) => <FeedCard key={i} i={i} />)}
                        </div>
                    </Reveal>

                    {/* Barta */}
                    <Reveal delay={0.15} className="relative h-120 overflow-hidden rounded-2xl bg-ink p-6 text-on-ink medium:p-8">
                        <LabelMono className="text-on-ink/60">Barta</LabelMono>
                        <h3 className={`${DISPLAY} mt-2 text-3xl`}>A timeline that stays</h3>
                        <ul className="mt-6 space-y-2 text-sm text-on-ink/70">
                            <li>· Stories evolve over time</li>
                            <li>· Progress is visible</li>
                            <li>· Followers follow journeys</li>
                            <li>· You control your feed</li>
                        </ul>
                        <div className="absolute top-24 right-12 bottom-8 w-px bg-on-ink/15">
                            {[0, 1, 2, 3, 4].map((i) => (
                                <motion.span key={i}
                                    initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
                                    transition={{ delay: 0.3 + i * 0.25, ease }}
                                    className="absolute -left-1.5 size-3 rounded-full bg-accent"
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
