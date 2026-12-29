import AccessBanner from "./AccessBanner";
import Timeline from "./Timeline";

// Access banner (paid / approval-only journeys) above the chapter timeline
const TimelineSection = ({ journey, chapters, controls, access, relation, ownerName, requestFollow, busy, onShareEntry }) => {
    return (
        <section className="mt-12">
            {access !== "full" && <AccessBanner journalId={journey.id} relation={relation} owner={ownerName} requestFollow={requestFollow} busy={busy} />}
            <Timeline journey={journey} chapters={chapters} controls={controls} access={access} onShareEntry={onShareEntry} />
        </section>
    );
}

export default TimelineSection;
