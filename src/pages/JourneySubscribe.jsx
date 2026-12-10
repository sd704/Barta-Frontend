import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "motion/react";
import { ArrowLeft, Check, CreditCard, Infinity as InfinityIcon, Lock, ShieldCheck, Sparkles } from "lucide-react";
import JourneyNotFound from "../components/journeyComponents/JourneyNotFound";
import { journeyBySlug } from "../components/journeyComponents/JourneyData";
import { fieldCls } from "../components/journeyComponents/journeyMeta";
import { journeySubscribed } from "../redux/journalSlice";

const PERKS = [
    [Lock, "Every entry, in full — not just the titles"],
    [Sparkles, "Journey progress and milestones"],
    [InfinityIcon, "All future updates, forever"],
    [Check, "You're followed automatically"],
];

const cardCls = "rounded-[10px] bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)]";
const labelCls = "mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]";
const fadeUp = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } };

const JourneySubscribe = () => {
    const { jid } = useParams();
    const journey = journeyBySlug(jid);
    if (!journey) return <JourneyNotFound />;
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

    const owner = journey.owner?.fullName ?? "the author";

    return (
        <div className="h-screen w-screen overflow-y-scroll">
            <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
                <Link to={`/journal/${journey.slug}`} className="mb-6 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] hover:text-[#18181b] transition-colors">
                    <ArrowLeft className="size-3" /> {journey.title}
                </Link>

                {stage === "done" ? (
                    <motion.div className={`${cardCls} mx-auto max-w-md p-10 text-center`} {...fadeUp}>
                        <motion.div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-[#32d74b] text-white shadow-[0_0_24px_#32d74b]"
                            initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
                            <Check className="size-7" strokeWidth={2.5} />
                        </motion.div>
                        <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#32d74b]">Payment successful</div>
                        <h1 className="mt-2 text-2xl font-medium tracking-tight">You're subscribed</h1>
                        <p className="mt-2 text-sm text-[#71717a]">You now follow “{journey.title}” with full access, forever.</p>
                        <div className="mt-6 h-1 overflow-hidden rounded-full bg-zinc-200">
                            <motion.div className="h-full bg-[#18181b]" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2, ease: "linear" }} />
                        </div>
                        <p className="mt-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Opening the journey…</p>
                    </motion.div>
                ) : (
                    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                        <motion.section {...fadeUp}>
                            <h1 className="text-3xl font-medium tracking-tight">Unlock this journey</h1>
                            <div className={`${cardCls} mt-6 flex gap-4 p-4`}>
                                <img src={journey.cover} alt="" className="size-20 rounded-md object-cover border border-black/8" />
                                <div className="min-w-0">
                                    <h2 className="font-medium">{journey.title}</h2>
                                    <p className="text-sm text-[#71717a]">by {owner}</p>
                                    <p className="mt-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{journey.chapters.length} chapters · {journey.entryCount} entries</p>
                                </div>
                            </div>
                            <ul className="mt-6 space-y-3 text-sm">
                                {PERKS.map(([Icon, text]) => (
                                    <li key={text} className="flex items-center gap-3">
                                        <span className="grid size-7 place-items-center rounded-sm bg-zinc-100 border border-black/8"><Icon className="size-3.5" /></span>
                                        {text}
                                    </li>
                                ))}
                            </ul>
                        </motion.section>

                        <motion.form {...fadeUp} onSubmit={(e) => { e.preventDefault(); setStage("paying"); }} className={`${cardCls} h-fit space-y-4 p-6`}>
                            <div className="flex items-end justify-between border-b border-black/8 pb-4">
                                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Total</span>
                                <span className="font-mono text-3xl font-semibold">$5.00</span>
                            </div>
                            <label className="block">
                                <span className={labelCls}>Card number</span>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#71717a]" />
                                    <input defaultValue="4242 4242 4242 4242" className={`${fieldCls} pl-9 font-mono`} />
                                </div>
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                <label><span className={labelCls}>Expiry</span><input defaultValue="12 / 28" className={`${fieldCls} font-mono`} /></label>
                                <label><span className={labelCls}>CVC</span><input defaultValue="123" className={`${fieldCls} font-mono`} /></label>
                            </div>
                            <button type="submit" disabled={stage === "paying"} className="w-full rounded-sm bg-[#18181b] py-3 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 disabled:opacity-60 transition-colors">
                                {stage === "paying" ? "Processing…" : "Pay $5.00"}
                            </button>
                            <p className="flex items-center justify-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                                <ShieldCheck className="size-3" /> Demo checkout · no real charge
                            </p>
                        </motion.form>
                    </div>
                )}
            </main>
        </div>
    );
}

export default JourneySubscribe;
