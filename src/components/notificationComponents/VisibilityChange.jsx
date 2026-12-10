import { ArrowRight } from "lucide-react";
import { visibilityMeta } from "../journeyComponents/journeyMeta";

const Chip = ({ visibility, strong }) => {
    const { Icon, label } = visibilityMeta[visibility];
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] ${strong ? "border-[#201914]/70 bg-[#201914] text-[#FDFAF4]" : "border-[#DCD7CF] bg-[#F2EEE6]/60 text-[#6B6159]"}`}>
            <Icon className="h-3 w-3" /> {label}
        </span>
    );
}

// "Public -> Private": the journal's visibility before and after (stored on the notification, since it can change again)
const VisibilityChange = ({ change }) => {
    return (
        <div className="mt-3 flex flex-wrap items-center gap-2" aria-label={`Visibility changed from ${visibilityMeta[change.from].label} to ${visibilityMeta[change.to].label}`}>
            <Chip visibility={change.from} />
            <ArrowRight className="h-3.5 w-3.5 text-[#6B6159]" />
            <Chip visibility={change.to} strong />
        </div>
    );
}

export default VisibilityChange
