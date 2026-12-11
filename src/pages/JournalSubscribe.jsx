import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { journeyBySlug } from "../mockData/journals";
import { journeySubscribed } from "../redux/journalSlice";
import PageShell from "../components/common/PageShell";
import BackLink from "../components/common/BackLink";
import JournalNotFound from "../components/common/JournalNotFound";
import SubscribeSuccess from "../components/journalSubscribe/SubscribeSuccess";
import SubscribeSummary from "../components/journalSubscribe/SubscribeSummary";
import CheckoutForm from "../components/journalSubscribe/CheckoutForm";

const JournalSubscribe = () => {
    const { jid } = useParams();
    const journey = journeyBySlug(jid);
    if (!journey) return <JournalNotFound />;
    return <Checkout key={journey.slug} journey={journey} />;
}

// Demo checkout: "form" -> "paying" (0.9s) -> "done" (2s) -> back to the journey
const Checkout = ({ journey }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [stage, setStage] = useState("form");

    useEffect(() => {
        if (stage === "paying") {
            const t = setTimeout(() => { dispatch(journeySubscribed(journey.slug)); setStage("done"); }, 900);
            return () => clearTimeout(t);
        }
        if (stage === "done") {
            const t = setTimeout(() => navigate(`/journal/${journey.slug}`), 2000);
            return () => clearTimeout(t);
        }
    }, [stage, journey.slug, navigate, dispatch]);

    return (
        <PageShell className="max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
            <BackLink to={`/journal/${journey.slug}`} label={journey.title} />

            {stage === "done" ? (
                <SubscribeSuccess title={journey.title} />
            ) : (
                <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                    <SubscribeSummary journey={journey} />
                    <CheckoutForm paying={stage === "paying"} onPay={() => setStage("paying")} />
                </div>
            )}
        </PageShell>
    );
}

export default JournalSubscribe;
