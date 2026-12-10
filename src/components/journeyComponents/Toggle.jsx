import { motion } from "motion/react";

// Replacement for shadcn's Switch
const Toggle = ({ checked, onChange, label }) => {
    return (
        <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors cursor-pointer ${checked ? "bg-[#18181b]" : "bg-zinc-300"}`}>
            <motion.span className="block size-4 rounded-full bg-white shadow-sm"
                animate={{ x: checked ? 16 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 32 }} />
        </button>
    );
}

export default Toggle;
