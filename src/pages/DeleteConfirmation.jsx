import { Link, Navigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Check } from "lucide-react";

const cardCls = "rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)]";
const fadeUp = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } };

// Shown after a journal or an entry is deleted: /journal/deleted
// location.state: { kind: "journal", title } or { kind: "entry", title, journeyTitle, journeySlug }
const DeleteConfirmation = () => {
    const { state } = useLocation();
    // Opened directly (refresh, shared link): there is nothing to confirm
    if (!state?.kind) return <Navigate to="/journal" replace />;

    const entry = state.kind === "entry";
    const back = entry ? { to: `/journal/${state.journeySlug}`, label: "Back to journey" } : { to: "/journal", label: "Back to journal" };

    return (
        <div className="h-screen w-screen overflow-y-scroll">
            <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
                <h1 className="mb-8 text-3xl font-medium tracking-tight">{entry ? "Entry deleted" : "Journal deleted"}</h1>

                <motion.div className={`${cardCls} p-8 text-center`} {...fadeUp}>
                    <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-[#18181b] text-[#f4f3f0]"><Check className="size-5" /></div>
                    <h2 className="text-xl font-medium">{entry ? "Entry deleted" : "Journal deleted"}</h2>
                    <p className="mt-2 text-sm text-[#71717a]">
                        {entry
                            ? <>“{state.title}” has been permanently removed from “{state.journeyTitle}”.</>
                            : <>“{state.title}” and everything in it has been permanently removed.</>}
                    </p>
                    <p className="mt-1 text-sm text-[#71717a]">Design demo — deletions only last for this session.</p>
                    <Link to={back.to} replace className="mt-6 inline-block rounded-sm bg-[#18181b] px-4 py-2 text-sm text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">{back.label}</Link>
                </motion.div>
            </main>
        </div>
    );
}

export default DeleteConfirmation;
