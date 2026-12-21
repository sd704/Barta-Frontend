import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { journeySubscribed } from "../redux/journalSlice";
import useJourney from "../hooks/useJourney";
import PageShell from "../components/common/PageShell";
import PageLoader from "../components/common/PageLoader";
import BackLink from "../components/common/BackLink";
import JournalNotFound from "../components/common/JournalNotFound";
import SubscribeSuccess from "../components/journalSubscribe/SubscribeSuccess";
import SubscribeSummary from "../components/journalSubscribe/SubscribeSummary";
import CheckoutForm from "../components/journalSubscribe/CheckoutForm";

const JournalSubscribe = () => {
    const { jid } = useParams();
    const { journey, isLoading, error } = useJourney(jid);
    if (isLoading) return <PageLoader />;
    if (error) return <JournalNotFound error={error} />;
    return <Checkout key={journey.id} journey={journey} />;
}

// Demo checkout until API item 15: "form" -> "paying" (0.9s) -> "done" (2s) -> back to the journey
const Checkout = ({ journey }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [stage, setStage] = useState("form");

    useEffect(() => {
        if (stage === "paying") {
            const t = setTimeout(() => { dispatch(journeySubscribed(journey.id)); setStage("done"); }, 900);
            return () => clearTimeout(t);
        }
        if (stage === "done") {
            const t = setTimeout(() => navigate(`/journal/${journey.id}`), 2000);
            return () => clearTimeout(t);
        }
    }, [stage, journey.id, navigate, dispatch]);

    return (
        <PageShell width="unit-2">
            <BackLink to={`/journal/${journey.id}`} label={journey.title} />

            {stage === "done" ? (
                <SubscribeSuccess title={journey.title} />
            ) : (
                <div className="grid grid-cols-1 gap-8 large:cols-2-1">
                    <SubscribeSummary journey={journey} />
                    <CheckoutForm paying={stage === "paying"} onPay={() => setStage("paying")} />
                </div>
            )}
        </PageShell>
    );
}

export default JournalSubscribe;
