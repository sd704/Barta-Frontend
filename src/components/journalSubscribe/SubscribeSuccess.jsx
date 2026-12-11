import { motion } from "motion/react";
import { Check } from "lucide-react";
import { fadeUp } from "../../utils/animations";
import { cardCls } from "../../utils/journalMeta";

// Payment done: a 2s bar runs while the page redirects to the journey
const SubscribeSuccess = ({ title }) => {
    return (
        <motion.div className={`${cardCls} mx-auto max-w-md p-10 text-center`} {...fadeUp()}>
            <motion.div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-[#32d74b] text-white shadow-[0_0_24px_#32d74b]"
                initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
                <Check className="size-7" strokeWidth={2.5} />
            </motion.div>
            <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#32d74b]">Payment successful</div>
            <h1 className="mt-2 text-2xl font-medium tracking-tight">You're subscribed</h1>
            <p className="mt-2 text-sm text-[#71717a]">You now follow “{title}” with full access, forever.</p>
            <div className="mt-6 h-1 overflow-hidden rounded-full bg-zinc-200">
                <motion.div className="h-full bg-[#18181b]" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2, ease: "linear" }} />
            </div>
            <p className="mt-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Opening the journey…</p>
        </motion.div>
    );
}

export default SubscribeSuccess;
