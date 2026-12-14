import { Navigate, useLocation } from "react-router-dom";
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
        <ConfirmationCard title={title} linkTo={back.to} linkLabel={back.label} replace>
            <p>
                {entry
                    ? <>“{state.title}” has been permanently removed from “{state.journeyTitle}”.</>
                    : <>“{state.title}” and everything in it has been permanently removed.</>}
            </p>
            <p className="mt-1">Design demo — deletions only last for this session.</p>
        </ConfirmationCard>
    );
}

export default DeleteConfirmation;
