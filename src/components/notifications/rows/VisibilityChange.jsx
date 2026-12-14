import { ArrowRight } from "lucide-react";
import { visibilityMeta } from "../../../utils/journalMeta";
import cn from "../../../utils/cn";

const Chip = ({ visibility, strong }) => {
    const { Icon, label } = visibilityMeta[visibility];
    return (
        <span className={cn("micro inline-flex items-center gap-1.5 rounded-full border px-3 py-1 tracking-widest",
            strong ? "border-ink/70 bg-ink text-on-ink" : "border-divider bg-page/60 text-muted")}>
            <Icon className="h-3 w-3" aria-hidden="true" /> {label}
        </span>
    );
}

// "Public -> Private": the journal's visibility before and after (stored on the notification, since it can change again)
const VisibilityChange = ({ change, className }) => {
    return (
        <div className={cn("mt-3 flex flex-wrap items-center gap-2", className)} aria-label={`Visibility changed from ${visibilityMeta[change.from].label} to ${visibilityMeta[change.to].label}`}>
            <Chip visibility={change.from} />
            <ArrowRight className="size-4 text-muted" aria-hidden="true" />
            <Chip visibility={change.to} strong />
        </div>
    );
}

export default VisibilityChange
