import { ArrowUpRight, Lock } from "lucide-react";
import Button from "../common/Button";
import { Chip, DISPLAY, GhostButton, LabelMono, Reveal, StaticDemo, WindowFrame } from "./primitives";

const BLURRED = [
    "The first investor I ever pitched told me, in the kindest possible voice, that...",
    "By the end of the seed round, I had learned three things I wish someone...",
    "The honest truth about valuation, dilution, and the awkward dinner where...",
];

const SectionMonetization = () => {
    return (
        <section id="pricing" className="relative border-t border-divider bg-divider/30 px-6 py-32 expanded:px-8">
            <div className="mx-auto grid max-w-6xl items-center gap-16 expanded:grid-cols-2">
                <Reveal>
                    <LabelMono>Monetization</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                        Some chapters <br /> are <span className="italic">for subscribers.</span>
                    </h2>
                    <p className="mt-6 max-w-md leading-relaxed text-muted">
                        Publish premium chapters, exclusive journal entries, or full mentorship journeys. Your story, your terms.
                    </p>
                    <div className="mt-8">
                        <GhostButton>How payouts work <ArrowUpRight className="size-3.5" aria-hidden="true" /></GhostButton>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <WindowFrame title="building a startup / chapter 5">
                        {/* Static copy of a locked chapter with the journal's access banner */}
                        <StaticDemo className="relative p-8 [zoom:0.75] medium:[zoom:1]">
                            <div className="mb-4 flex items-center justify-between">
                                <LabelMono>Chapter 05</LabelMono>
                                <Chip tone="accent"><Lock className="size-3" aria-hidden="true" /> Subscribers only</Chip>
                            </div>
                            <h3 className={`${DISPLAY} text-4xl leading-tight`}>Fundraising Strategy</h3>
                            <div className="mt-6 flex flex-col gap-3 select-none">
                                {BLURRED.map((t) => <p key={t} className="text-muted blur-sm">{t}</p>)}
                            </div>
                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-faint bg-card p-5">
                                <div className="flex items-start gap-3">
                                    <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-on-ink">
                                        <Lock className="size-5" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <div className="micro text-accent">Unlock 4 premium chapters</div>
                                        <p className="mt-1 text-sm text-ink/80">$6 / month · cancel anytime</p>
                                    </div>
                                </div>
                                <Button className="px-4">Subscribe</Button>
                            </div>
                        </StaticDemo>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionMonetization;
