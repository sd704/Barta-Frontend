import { motion } from "motion/react";
import ChapterDivider from "../journalOverview/ChapterDivider";
import TimelineEntry from "../journalOverview/TimelineEntry";
import { DISPLAY, LabelMono, Reveal, StaticDemo, WindowFrame, ease } from "./primitives";

const JOURNAL_ID = "landing-learning-japanese";

const entry = (id, type, title, preview, date, likes) => ({ id, type, title, preview, date, likes, tags: [], comments: [] });

// Latest chapter first, like the old demo
const CHAPTERS = [
    {
        id: "c2", number: "02", title: "Speaking", entries: [
            entry("e5", "milestone", "Passed JLPT N4", "A milestone I didn't think I'd hit this year.", "2026-12-06T09:00:00Z", 128),
            entry("e3", "journal", "First conversation, in Japanese", "Konbini staff. Two whole sentences. I'll take it.", "2026-11-19T13:40:00Z", 76),
        ],
    },
    {
        id: "c1", number: "01", title: "Foundations", entries: [
            entry("e1", "journal", "Started", "", "2026-05-17T08:00:00Z", 12),
        ],
    },
];

// Global position of each entry, for the stagger
const ORDER = CHAPTERS.flatMap((c) => c.entries.map((e) => e.id));

const SectionFollow = () => {
    return (
        <section id="stories" className="relative border-t border-divider px-6 py-32 expanded:px-8">
            <div className="mx-auto grid max-w-6xl items-start gap-16 expanded:grid-cols-2">
                <Reveal className="expanded:sticky expanded:top-32">
                    <LabelMono>Follow Stories</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-4xl medium:text-5xl expanded:text-6xl`}>
                        Follow journeys, <br /> not endless content.
                    </h2>
                    <p className="mt-6 max-w-md leading-relaxed text-muted">
                        Subscribe to a person's arc instead of their noise. New chapter? You'll know. Quiet week? That's fine too.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <WindowFrame title="learning japanese · ayaka" className="mx-auto max-w-md">
                        {/* A scaled-down copy: it doesn't need to look life size */}
                        <StaticDemo className="canvas-grid p-8 [zoom:0.65] medium:[zoom:0.8]">
                            <div className={`${DISPLAY} mb-1 text-3xl`}>Learning Japanese</div>
                            <div className="text-sm text-muted">Day 211 · 2 chapters · 3 milestones this month</div>

                            {/* Same structure as journalOverview/Timeline: the line runs through the nodes at left-6 */}
                            <div className="relative">
                                <div className="absolute top-2 bottom-0 left-6 w-px bg-faint" />
                                {CHAPTERS.map((ch) => (
                                    <div key={ch.id}>
                                        <ChapterDivider chapter={ch} />
                                        <div className="space-y-8">
                                            {ch.entries.map((e) => (
                                                <motion.div key={e.id}
                                                    initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-15% 0px" }}
                                                    transition={{ delay: ORDER.indexOf(e.id) * 0.12, ease }}>
                                                    <TimelineEntry entry={e} journalId={JOURNAL_ID} />
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </StaticDemo>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionFollow;
