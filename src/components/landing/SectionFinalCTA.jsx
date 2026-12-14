import { motion } from "motion/react";
import BackgroundTimeline from "./BackgroundTimeline";
import { DISPLAY, LabelMono, Logo, PrimaryButton, Reveal, ease } from "./primitives";

const SectionFinalCTA = () => {
    return (
        <section className="relative flex min-h-dvh items-center justify-center overflow-hidden border-t border-divider px-6 py-32 expanded:px-8">
            <div className="absolute inset-0">
                <BackgroundTimeline finale />
            </div>
            <div className="relative mx-auto max-w-4xl text-center">
                <Reveal>
                    <LabelMono>Begin</LabelMono>
                </Reveal>
                <Reveal delay={0.1}>
                    <h2 className={`${DISPLAY} mt-6 text-5xl medium:text-7xl expanded:text-8xl large:text-9xl`}>
                        Build your story. <br /> <span className="italic">Find your people.</span>
                    </h2>
                </Reveal>
                <Reveal delay={0.2}>
                    <p className="mx-auto mt-8 max-w-md text-lg text-muted">
                        Document your life. Share your progress. Connect with people who care.
                    </p>
                </Reveal>
                <Reveal delay={0.3}>
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                        <PrimaryButton to="/auth#signup">Start your first journey</PrimaryButton>
                    </div>
                </Reveal>
                {/* finale logo bloom */}
                <motion.div initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: 1.8, duration: 0.8, ease }} className="mt-16 flex justify-center">
                    <Logo />
                </motion.div>
            </div>
        </section>
    );
};

export default SectionFinalCTA;
