import { ArrowUpRight, Lock } from "lucide-react";
import { Chip, DISPLAY, GhostButton, LabelMono, Reveal, WindowFrame } from "./primitives";

const BLURRED = [
    "The first investor I ever pitched told me, in the kindest possible voice, that...",
    "By the end of the seed round, I had learned three things I wish someone...",
    "The honest truth about valuation, dilution, and the awkward dinner where...",
];

const SectionMonetization = () => {
    return (
        <section id="pricing" className="relative border-t border-[#e7e3da] bg-[#f1ece2]/30 px-5 py-32 md:px-8">
            <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1fr_1.1fr]">
                <Reveal>
                    <LabelMono>Monetization</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-5xl leading-[1.05] md:text-6xl`}>
                        Some chapters <br /> are <span className="italic">for subscribers.</span>
                    </h2>
                    <p className="mt-6 max-w-md leading-relaxed text-[#5a5a60]">
                        Publish premium chapters, exclusive journal entries, or full mentorship journeys. Your story, your terms.
                    </p>
                    <div className="mt-8">
                        <GhostButton>How payouts work <ArrowUpRight className="h-3.5 w-3.5" /></GhostButton>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <WindowFrame title="building a startup / chapter 5">
                        <div className="relative p-8">
                            <div className="mb-4 flex items-center justify-between">
                                <LabelMono>Chapter 05</LabelMono>
                                <Chip tone="accent"><Lock className="h-3 w-3" /> Subscribers only</Chip>
                            </div>
                            <h3 className={`${DISPLAY} text-4xl leading-tight`}>Fundraising Strategy</h3>
                            <div className="mt-6 space-y-3 select-none">
                                {BLURRED.map((t) => <p key={t} className="text-[#5a5a60] blur-sm">{t}</p>)}
                            </div>
                            <div className="mt-8 flex items-center justify-between rounded-xl border border-orange-600/30 bg-orange-600/5 p-4">
                                <div className="flex items-center gap-3">
                                    <Lock className="h-4 w-4 text-orange-600" />
                                    <div className="text-sm">
                                        <div className="font-medium">Unlock 4 premium chapters</div>
                                        <div className="text-xs text-[#5a5a60]">$6 / month · cancel anytime</div>
                                    </div>
                                </div>
                                <button type="button" className="cursor-pointer rounded-full bg-orange-600 px-4 py-2 text-xs font-medium text-white">Subscribe</button>
                            </div>
                        </div>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionMonetization;
