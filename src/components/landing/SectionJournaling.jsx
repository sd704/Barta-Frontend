import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { DISPLAY, LabelMono, Reveal, WindowFrame, ease } from "./primitives";

const CONTENTS = ["Premise", "Outline", "First Draft", "Voice", "The Middle"];

const SectionJournaling = () => {
    return (
        <section className="relative border-t border-[#e7e3da] bg-[#f1ece2]/30 px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Journaling & Storytelling</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-5xl leading-[1.05] md:text-6xl`}>
                        Read it like a book. <span className="italic">Because it is one.</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1} className="mt-14">
                    <WindowFrame title="writing a book / chapter 3">
                        <div className="grid divide-[#e7e3da] md:grid-cols-[220px_1fr] md:divide-x">
                            {/* TOC */}
                            <div className="bg-[#faf8f4]/50 p-6">
                                <LabelMono>Contents</LabelMono>
                                <ul className="mt-4 space-y-2 text-sm">
                                    {CONTENTS.map((c, i) => (
                                        <li key={c} className={`flex items-center gap-2 ${i === 2 ? "font-medium text-[#0e0e10]" : "text-[#5a5a60]"}`}>
                                            <span className={`h-1 w-3 rounded-full ${i === 2 ? "bg-orange-600" : "bg-[#e7e3da]"}`} />
                                            {c}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Page */}
                            <div>
                                <div className="relative h-1 bg-[#e7e3da]">
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: "62%" }} viewport={{ once: true }}
                                        transition={{ duration: 1.4, ease, delay: 0.3 }} className="absolute inset-y-0 left-0 bg-orange-600" />
                                </div>
                                <div className="p-8 md:p-12">
                                    <LabelMono>Chapter 03 · First Draft</LabelMono>
                                    <h3 className={`${DISPLAY} mt-3 text-4xl leading-tight`}>The week I almost stopped writing.</h3>
                                    <div className="mt-6 space-y-4 leading-relaxed text-[#5a5a60]">
                                        <p>I sat in front of the blinking cursor for four days. Nothing came. Then on the fifth morning, I wrote a single sentence I actually liked, and the rest followed.</p>
                                        <p>This is what I learned: <span className="text-[#0e0e10]">the work doesn't begin until you let yourself write something bad.</span></p>
                                    </div>
                                    <div className="mt-8 flex items-start gap-3 rounded-xl border border-orange-600/20 bg-orange-600/10 p-5">
                                        <Sparkles className="mt-0.5 h-4 w-4 text-orange-600" />
                                        <div>
                                            <div className="font-medium text-[#0e0e10]">Milestone</div>
                                            <div className="text-sm text-[#5a5a60]">Finished the messy first draft.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionJournaling;
