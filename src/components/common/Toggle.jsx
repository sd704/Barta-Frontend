import { motion } from "motion/react";
import cn from "../../utils/cn";

// Small on/off switch: inset track, raised knob, accent when on.
// disabled: can't be flipped; it shows no hover title so a parent can explain why (e.g. "Coming Soon")
const Toggle = ({ checked, onChange, label, disabled = false }) => {
    return (
        <button type="button" role="switch" aria-checked={checked} aria-label={label} title={disabled ? undefined : label} disabled={disabled}
            onClick={() => onChange?.(!checked)}
            className={cn("relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 shadow-inset-deep transition-colors disabled:cursor-not-allowed", checked ? "bg-accent" : "bg-page")}>
            <motion.span className="block size-4 rounded-full bg-card shadow-knob"
                animate={{ x: checked ? 16 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 32 }} />
        </button>
    );
}

export default Toggle;
