import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import BackgroundTimeline from "./BackgroundTimeline";
import DiscoverScreenshot from "./DiscoverScreenshot";
import { Chip, DISPLAY, GhostButton, PrimaryButton, WindowFrame, ease } from "./primitives";

const SectionHero = () => {
    return (
        <section className="relative min-h-dvh overflow-hidden pt-24 pb-24 medium:pt-32">
            <div className="absolute inset-0">
                <BackgroundTimeline />
            </div>
            <div className="relative mx-auto max-w-6xl px-6 pt-12 text-center expanded:px-8 expanded:pt-16">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
                    <Chip tone="accent"><Sparkles className="size-3" aria-hidden="true" /> Now in private beta</Chip>
                </motion.div>

                <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 }}
                    className={`${DISPLAY} mt-6 text-5xl text-ink medium:text-7xl expanded:text-8xl large:text-9xl`}>
                    Your life is more <br /> than a <em className="text-accent italic">feed.</em>
                </motion.h1>

                <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.25 }}
                    className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
                    Document your journey. Share your progress. Follow the stories that actually matter.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.4 }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-3">
                    <PrimaryButton to="/auth#signup">Get started</PrimaryButton>
                    <GhostButton to="#journeys">Explore journeys</GhostButton>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, ease, delay: 0.6 }}
                    className="label mt-6 flex flex-wrap items-center justify-center gap-3 tracking-widest">
                    <span>Stories</span>
                    <span className="size-1 rounded-full bg-muted/40" />
                    <span>Friendships</span>
                    <span className="size-1 rounded-full bg-muted/40" />
                    <span>Progress</span>
                </motion.div>

                {/* Floating screenshot of the Discover feed */}
                <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.55 }}
                    className="relative mx-auto mt-16 max-w-4xl">
                    <WindowFrame title="barta.app / feed">
                        <DiscoverScreenshot />
                    </WindowFrame>
                </motion.div>
            </div>
        </section>
    );
};

export default SectionHero;
