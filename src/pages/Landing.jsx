import Nav from "../components/landingComponents/Nav";
import Footer from "../components/landingComponents/Footer";
import SectionHero from "../components/landingComponents/SectionHero";
import SectionProblem from "../components/landingComponents/SectionProblem";
import SectionJourneys from "../components/landingComponents/SectionJourneys";
import SectionConnections from "../components/landingComponents/SectionConnections";
import SectionFollow from "../components/landingComponents/SectionFollow";
import SectionJournaling from "../components/landingComponents/SectionJournaling";
import SectionPrivacy from "../components/landingComponents/SectionPrivacy";
import SectionSpace from "../components/landingComponents/SectionSpace";
import SectionControlledFeed from "../components/landingComponents/SectionControlledFeed";
import SectionFeed from "../components/landingComponents/SectionFeed";
import SectionChat from "../components/landingComponents/SectionChat";
import SectionMonetization from "../components/landingComponents/SectionMonetization";
import SectionReplay from "../components/landingComponents/SectionReplay";
import SectionTestimonials from "../components/landingComponents/SectionTestimonials";
import SectionFinalCTA from "../components/landingComponents/SectionFinalCTA";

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
