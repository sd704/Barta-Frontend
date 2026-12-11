import Nav from "../components/landing/Nav";
import Footer from "../components/landing/Footer";
import SectionHero from "../components/landing/SectionHero";
import SectionProblem from "../components/landing/SectionProblem";
import SectionJourneys from "../components/landing/SectionJourneys";
import SectionConnections from "../components/landing/SectionConnections";
import SectionFollow from "../components/landing/SectionFollow";
import SectionJournaling from "../components/landing/SectionJournaling";
import SectionPrivacy from "../components/landing/SectionPrivacy";
import SectionSpace from "../components/landing/SectionSpace";
import SectionControlledFeed from "../components/landing/SectionControlledFeed";
import SectionFeed from "../components/landing/SectionFeed";
import SectionChat from "../components/landing/SectionChat";
import SectionMonetization from "../components/landing/SectionMonetization";
import SectionReplay from "../components/landing/SectionReplay";
import SectionTestimonials from "../components/landing/SectionTestimonials";
import SectionFinalCTA from "../components/landing/SectionFinalCTA";

// Public landing page at "/". The three CSS variables swap the page's fonts without any global CSS:
// font-sans = Inter Tight, font-serif = Instrument Serif (headlines), font-mono = JetBrains Mono.
// The fonts are loaded by the <link> in index.html.
const Landing = () => {
    return (
        <div className="bg-[#faf8f4] font-sans text-[#0e0e10] antialiased selection:bg-orange-600 selection:text-white [--font-mono:'JetBrains_Mono',ui-monospace,monospace] [--font-sans:'Inter_Tight',ui-sans-serif,system-ui,sans-serif] [--font-serif:'Instrument_Serif',ui-serif,Georgia,serif]">
            <Nav />
            <main>
                <SectionHero />
                <SectionProblem />
                <SectionJourneys />
                <SectionConnections />
                <SectionFollow />
                <SectionJournaling />
                <SectionPrivacy />
                <SectionSpace />
                <SectionControlledFeed />
                <SectionFeed />
                <SectionChat />
                <SectionMonetization />
                <SectionReplay />
                <SectionTestimonials />
                <SectionFinalCTA />
            </main>
            <Footer />
        </div>
    );
};

export default Landing;
