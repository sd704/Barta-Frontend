import { motion } from "motion/react";
import { BookOpen, Quote } from "lucide-react";
import { DISPLAY, LabelMono, Reveal } from "./primitives";

const TESTIMONIALS = [
    { name: "Maya Chen", role: "Founder, Greenline", quote: "I stopped posting on Twitter. I started writing my company's journey instead. The right people found us.", journey: "Building Greenline · 142 entries" },
    { name: "Ayaka Tanaka", role: "Designer & language learner", quote: "211 days in. I can finally read the menus I used to point at. Barta is the only thing that kept the streak alive.", journey: "Learning Japanese · 211 entries" },
    { name: "Theo Reyes", role: "Novelist", quote: "I wrote my book in public. It made me braver and the writing better.", journey: "Writing a Book · 47 entries" },
    { name: "Jordan Park", role: "Athlete", quote: "Eighteen months of training, all in one timeline. I can show you the exact day everything clicked.", journey: "Marathon Year · 312 entries" },
];

const SectionTestimonials = () => {
    return (
        <section className="relative overflow-hidden border-t border-[#e7e3da] bg-[#f1ece2]/30 px-5 py-32 md:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Stories from Barta</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-5xl leading-[1.05] md:text-6xl`}>
                        People building <span className="italic">something worth following.</span>
                    </h2>
                </Reveal>
            </div>

            {/* Two copies side by side, the track slides by exactly one copy so the loop is seamless */}
            <div className="mt-14 overflow-hidden">
                <motion.div className="flex gap-5 px-5" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
                    {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                        <div key={i} className="w-[380px] shrink-0 rounded-2xl border border-[#e7e3da] bg-white p-7">
                            <Quote className="h-5 w-5 text-orange-600" />
                            <p className="mt-4 leading-relaxed text-[#0e0e10]">"{t.quote}"</p>
                            <div className="mt-6 flex items-center gap-3 border-t border-[#e7e3da] pt-5">
                                <div className="h-10 w-10 rounded-full bg-linear-to-br from-orange-600 to-amber-200" />
                                <div>
                                    <div className="text-sm font-medium">{t.name}</div>
                                    <div className="text-xs text-[#5a5a60]">{t.role}</div>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[#5a5a60]">
                                <BookOpen className="h-3 w-3" /> {t.journey}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default SectionTestimonials;
