import { motion } from "motion/react";
import { BookOpen, Quote } from "lucide-react";
import SoftCard from "../common/SoftCard";
import { DISPLAY, LabelMono, Reveal } from "./primitives";

const TESTIMONIALS = [
    { name: "Maya Chen", role: "Founder, Greenline", quote: "I stopped posting on Twitter. I started writing my company's journey instead. The right people found us.", journey: "Building Greenline · 142 entries" },
    { name: "Ayaka Tanaka", role: "Designer & language learner", quote: "211 days in. I can finally read the menus I used to point at. Barta is the only thing that kept the streak alive.", journey: "Learning Japanese · 211 entries" },
    { name: "Theo Reyes", role: "Novelist", quote: "I wrote my book in public. It made me braver and the writing better.", journey: "Writing a Book · 47 entries" },
    { name: "Jordan Park", role: "Athlete", quote: "Eighteen months of training, all in one timeline. I can show you the exact day everything clicked.", journey: "Marathon Year · 312 entries" },
];

const SectionTestimonials = () => {
    return (
        <section className="relative overflow-hidden border-t border-divider bg-divider/30 px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Stories from Barta</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-4xl medium:text-5xl expanded:text-6xl`}>
                        People building <span className="italic">something worth following.</span>
                    </h2>
                </Reveal>
            </div>

            {/* Two copies side by side, the track slides by exactly one copy so the loop is seamless */}
            <div className="mt-16 overflow-hidden">
                <motion.div className="flex gap-6 px-6" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
                    {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                        <SoftCard key={i} size="lg" className="w-72 shrink-0 medium:w-96">
                            <Quote className="size-5 text-accent" aria-hidden="true" />
                            <p className="mt-4 leading-relaxed text-ink">"{t.quote}"</p>
                            <div className="mt-6 flex items-center gap-3 border-t border-divider pt-6">
                                <div className="size-12 shrink-0 rounded-full bg-linear-to-br from-accent to-accent-hi/30" />
                                <div>
                                    <div className="text-sm font-medium">{t.name}</div>
                                    <div className="text-xs text-muted">{t.role}</div>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-muted">
                                <BookOpen className="size-3" aria-hidden="true" /> {t.journey}
                            </div>
                        </SoftCard>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default SectionTestimonials;
