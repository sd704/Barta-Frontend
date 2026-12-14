import { motion } from "motion/react";
import { Check } from "lucide-react";
import { fadeUp } from "../../utils/animations";
import RaisedPanel from "../common/RaisedPanel";

// Payment done: a 2s bar runs while the page redirects to the journey
const SubscribeSuccess = ({ title }) => {
    return (
        <RaisedPanel className="mx-auto max-w-md text-center" {...fadeUp()}>
            <motion.div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-online text-on-ink shadow-glow-online"
                initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
                <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
            </motion.div>
            <div className="micro text-success">Payment successful</div>
            <h1 className="mt-2 text-2xl font-medium tracking-tight text-ink">You're subscribed</h1>
            <p className="mt-2 text-sm text-muted">You now follow “{title}” with full access, forever.</p>
            <div className="mt-6 h-1 overflow-hidden rounded-full bg-divider">
                <motion.div className="h-full bg-ink" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2, ease: "linear" }} />
            </div>
            <p className="micro mt-3">Opening the journey…</p>
        </RaisedPanel>
    );
}

export default SubscribeSuccess;
