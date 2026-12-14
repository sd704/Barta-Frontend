import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import ReadingSurface from "../common/ReadingSurface";
import EntryHeader from "../common/EntryHeader";
import MarkdownBody from "../common/MarkdownBody";
import cn from "../../utils/cn";
import { DISPLAY, LabelMono, Reveal, StaticDemo, WindowFrame, ease } from "./primitives";

const CONTENTS = ["Premise", "Outline", "First Draft", "Voice", "The Middle"];
const CURRENT = 2;

const ENTRY = {
    type: "milestone",
    visibility: "public",
    title: "The week I almost stopped writing.",
    preview: "I sat in front of the blinking cursor for four days. Nothing came. Then on the fifth morning, I wrote a single sentence I actually liked, and the rest followed.",
    date: "2026-11-21T07:30:00Z",
    readingTime: 4,
};
const BY = { fullName: "Theo Reyes", initials: "TR" };
const BODY = "This is what I learned: **the work doesn't begin until you let yourself write something bad.**";

const num = (i) => String(i + 1).padStart(2, "0");

const SectionJournaling = () => {
    return (
        <section className="relative border-t border-divider bg-divider/30 px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Journaling & Storytelling</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-4xl medium:text-5xl expanded:text-6xl`}>
                        Read it like a book. <span className="italic">Because it is one.</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1} className="mt-16">
                    <WindowFrame title="writing a book / chapter 3" className="mx-auto max-w-4xl">
                        {/* A scaled-down copy: it doesn't need to look life size */}
                        <StaticDemo className="canvas-grid flex [zoom:0.65] medium:[zoom:0.75] expanded:[zoom:0.8]">
                            {/* Chapter list, in the journal overview's chapter style */}
                            <div className="hidden w-64 shrink-0 p-8 medium:block">
                                <LabelMono>Contents</LabelMono>
                                <ul className="mt-6 flex flex-col gap-3">
                                    {CONTENTS.map((c, i) => (
                                        <li key={c} className="flex items-center gap-3">
                                            <div className={cn("grid size-9 shrink-0 place-items-center rounded-xl", i === CURRENT ? "bg-ink" : "bg-card")}>
                                                <span className={cn("micro font-bold", i === CURRENT && "text-on-ink")}>{num(i)}</span>
                                            </div>
                                            <div className="min-w-0">
                                                <div className="micro">Chapter {num(i)}</div>
                                                <div className={cn("truncate font-medium tracking-tight", i === CURRENT ? "text-ink" : "text-muted")}>{c}</div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Entry page */}
                            <div className="min-w-0 flex-1">
                                <div className="relative h-1 bg-divider">
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: "62%" }} viewport={{ once: true }}
                                        transition={{ duration: 1.4, ease, delay: 0.3 }} className="absolute inset-y-0 left-0 bg-accent" />
                                </div>
                                <div className="p-8">
                                    <LabelMono>Chapter 03 · First Draft</LabelMono>
                                    <ReadingSurface className="mt-4">
                                        <EntryHeader entry={ENTRY} by={BY} as="h3" animate={false} />
                                        <MarkdownBody>{BODY}</MarkdownBody>
                                        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-accent/20 bg-accent/10 p-5">
                                            <Sparkles className="mt-0.5 size-4 text-accent" aria-hidden="true" />
                                            <div>
                                                <div className="font-medium text-ink">Milestone</div>
                                                <div className="text-sm text-muted">Finished the messy first draft.</div>
                                            </div>
                                        </div>
                                    </ReadingSurface>
                                </div>
                            </div>
                        </StaticDemo>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionJournaling;
