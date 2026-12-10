import { motion } from "motion/react";
import BackgroundTimeline from "./BackgroundTimeline";
import { DISPLAY, LabelMono, Logo, PAPER_GRAIN, PrimaryButton, Reveal, ease } from "./primitives";

const SectionFinalCTA = () => {
    return (
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden border-t border-[#e7e3da] px-5 md:px-8">
            <div className={`absolute inset-0 opacity-50 ${PAPER_GRAIN}`} />
            <div className="absolute inset-0">
                <BackgroundTimeline finale />
            </div>
            <div className="relative mx-auto max-w-4xl py-32 text-center">
                <Reveal>
                    <LabelMono>Begin</LabelMono>
                </Reveal>
                <Reveal delay={0.1}>
                    <h2 className={`${DISPLAY} mt-6 text-[clamp(48px,10vw,128px)] leading-[0.95]`}>
                        Build your story. <br /> <span className="italic">Find your people.</span>
                    </h2>
                </Reveal>
                <Reveal delay={0.2}>
                    <p className="mx-auto mt-8 max-w-md text-lg text-[#5a5a60]">
                        Document your life. Share your progress. Connect with people who care.
                    </p>
                </Reveal>
                <Reveal delay={0.3}>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                        <PrimaryButton to="/auth#signup">Start your first journey</PrimaryButton>                    </div>
                </Reveal>
                {/* finale logo bloom */}
                <motion.div initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: 1.8, duration: 0.8, ease }} className="mt-20 flex justify-center">
                    <Logo />
                </motion.div>
            </div>
        </section>
    );
};

export default SectionFinalCTA;
