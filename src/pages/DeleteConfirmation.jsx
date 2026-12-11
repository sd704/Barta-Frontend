import { Navigate, useLocation } from "react-router-dom";
import PageShell from "../components/common/PageShell";
import PageTitle from "../components/common/PageTitle";
import ConfirmationCard from "../components/common/ConfirmationCard";

// Shown after a journal or an entry is deleted: /journal/deleted
// location.state: { kind: "journal", title } or { kind: "entry", title, journeyTitle, journeySlug }
const DeleteConfirmation = () => {
    const { state } = useLocation();
    // Opened directly (refresh, shared link): there is nothing to confirm
    if (!state?.kind) return <Navigate to="/journal" replace />;

    const entry = state.kind === "entry";
    const title = entry ? "Entry deleted" : "Journal deleted";
    const back = entry ? { to: `/journal/${state.journeySlug}`, label: "Back to journey" } : { to: "/journal", label: "Back to journal" };

    return (
        <PageShell className="max-w-3xl px-5 py-12 sm:py-16">
            <PageTitle>{title}</PageTitle>

            <ConfirmationCard title={title} linkTo={back.to} linkLabel={back.label} replace>
                <p className="mt-2 text-sm text-[#71717a]">
                    {entry
                        ? <>“{state.title}” has been permanently removed from “{state.journeyTitle}”.</>
                        : <>“{state.title}” and everything in it has been permanently removed.</>}
                </p>
                <p className="mt-1 text-sm text-[#71717a]">Design demo — deletions only last for this session.</p>
            </ConfirmationCard>
        </PageShell>
    );
}

export default DeleteConfirmation;
