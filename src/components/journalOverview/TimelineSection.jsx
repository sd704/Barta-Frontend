import AccessBanner from "./AccessBanner";
import Timeline from "./Timeline";

// Access banner (paid / approval-only journeys) above the chapter timeline
const TimelineSection = ({ journey, chapters, controls, access, relation, ownerName, requestFollow }) => {
    return (
        <section className="mt-12 mb-20">
            {access !== "full" && <AccessBanner slug={journey.slug} relation={relation} owner={ownerName} requestFollow={requestFollow} />}
            <Timeline journey={journey} chapters={chapters} controls={controls} access={access} />
        </section>
    );
}

export default TimelineSection;
