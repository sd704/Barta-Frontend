import { motion } from "motion/react";
import JournalCard from "../common/JournalCard";
import { journeyById } from "../../mockData/journals";
import { DISPLAY, LabelMono, Reveal, StaticDemo } from "./primitives";

const cover = (journalId) => journeyById(journalId).cover;

// Landing demo journeys in the shape JournalCard reads; the description is the latest milestone
const JOURNEYS = [
    { title: "Building a Startup", category: "Startup", cover: cover("learning-react"), followers: "1.2k", entryCount: 84, milestoneCount: 12, milestone: "First paying customer", progress: 68, lastUpdated: "2026-12-13" },
    { title: "Fitness Transformation", category: "Health", cover: cover("fitness-transformation"), followers: "3.4k", entryCount: 126, milestoneCount: 18, milestone: "Ran first half-marathon", progress: 54, lastUpdated: "2026-12-12" },
    { title: "Learning Japanese", category: "Language", cover: cover("learning-kanji"), followers: "892", entryCount: 211, milestoneCount: 9, milestone: "Passed N4", progress: 41, lastUpdated: "2026-12-10" },
    { title: "Writing a Book", category: "Writing", cover: cover("writing-a-novel"), followers: "612", entryCount: 47, milestoneCount: 7, milestone: "Finished Chapter 7", progress: 72, lastUpdated: "2026-12-08" },
    { title: "Becoming an Artist", category: "Craft", cover: cover("music-platform"), followers: "2.1k", entryCount: 168, milestoneCount: 5, milestone: "First gallery show", progress: 33, lastUpdated: "2026-12-05" },
    { title: "Restoring a Classic Car", category: "Mechanical", cover: cover("porsche-911"), followers: "540", entryCount: 63, milestoneCount: 6, milestone: "Engine runs again", progress: 58, lastUpdated: "2026-12-03" },
].map((j) => ({
    ...j,
    id: `landing-${j.title.toLowerCase().replaceAll(" ", "-")}`,
    description: `Latest: ${j.milestone}`,
    status: "active",
    visibility: "public",
}));

const SectionJourneys = () => {
    return (
        <section id="journeys" className="relative border-t border-divider bg-divider/30 px-6 py-32 expanded:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <LabelMono>Journeys</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 max-w-3xl text-4xl medium:text-5xl expanded:text-6xl`}>
                        Anything worth pursuing <span className="italic">is worth documenting.</span>
                    </h2>
                </Reveal>
                {/* Six cards sit evenly: 1 column on phones, 2x3 on tablets, 3x2 on desktop. The grid is narrower than the section so the cards stay small.
                    Each card is laid out ~400px wide like on /journal and zoomed down, so it keeps the real card's proportions */}
                <div className="mx-auto mt-16 grid max-w-xs grid-cols-1 gap-6 medium:max-w-2xl medium:grid-cols-2 large:max-w-4xl large:grid-cols-3">
                    {JOURNEYS.map((j, i) => (
                        <Reveal key={j.id} delay={i * 0.06}>
                            <motion.div whileHover={{ y: -4 }}>
                                <StaticDemo className="[zoom:0.75]">
                                    <JournalCard journey={j} />
                                </StaticDemo>
                            </motion.div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SectionJourneys;
