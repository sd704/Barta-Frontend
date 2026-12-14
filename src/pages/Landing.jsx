import { lazy } from "react";
import Nav from "../components/landing/Nav";
import Footer from "../components/landing/Footer";
import SectionHero from "../components/landing/SectionHero";
import LazySection from "../components/landing/LazySection";

// Everything below the hero is its own chunk, fetched as the reader scrolls towards it
const SectionProblem = lazy(() => import("../components/landing/SectionProblem"));
const SectionJourneys = lazy(() => import("../components/landing/SectionJourneys"));
const SectionConnections = lazy(() => import("../components/landing/SectionConnections"));
const SectionFollow = lazy(() => import("../components/landing/SectionFollow"));
const SectionJournaling = lazy(() => import("../components/landing/SectionJournaling"));
const SectionPrivacy = lazy(() => import("../components/landing/SectionPrivacy"));
const SectionSpace = lazy(() => import("../components/landing/SectionSpace"));
const SectionControlledFeed = lazy(() => import("../components/landing/SectionControlledFeed"));
const SectionFeed = lazy(() => import("../components/landing/SectionFeed"));
const SectionChat = lazy(() => import("../components/landing/SectionChat"));
const SectionMonetization = lazy(() => import("../components/landing/SectionMonetization"));
const SectionReplay = lazy(() => import("../components/landing/SectionReplay"));
const SectionTestimonials = lazy(() => import("../components/landing/SectionTestimonials"));
const SectionFinalCTA = lazy(() => import("../components/landing/SectionFinalCTA"));

// Public landing page at "/", on the app's grid canvas
const Landing = () => {
    return (
        <div className="canvas-grid overflow-x-clip font-sans text-ink antialiased selection:bg-accent selection:text-on-ink">
            <Nav />
            <main>
                <SectionHero />
                <LazySection><SectionProblem /></LazySection>
                <LazySection id="journeys"><SectionJourneys /></LazySection>
                <LazySection><SectionConnections /></LazySection>
                <LazySection id="stories"><SectionFollow /></LazySection>
                <LazySection><SectionJournaling /></LazySection>
                <LazySection id="privacy"><SectionPrivacy /></LazySection>
                <LazySection><SectionSpace /></LazySection>
                <LazySection><SectionControlledFeed /></LazySection>
                <LazySection><SectionFeed /></LazySection>
                <LazySection><SectionChat /></LazySection>
                <LazySection id="pricing"><SectionMonetization /></LazySection>
                <LazySection><SectionReplay /></LazySection>
                <LazySection><SectionTestimonials /></LazySection>
                <LazySection><SectionFinalCTA /></LazySection>
            </main>
            <Footer />
        </div>
    );
};

export default Landing;
