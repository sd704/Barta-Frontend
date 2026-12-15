import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import cn from "../../utils/cn";

// One line of a settings group: round icon, title + description, and a control on the right.
//  to / onClick  make the whole row pressable (a chevron is shown unless a control is passed)
//  soon          greys the row out, blocks it, and shows a "Coming Soon" tag on hover (always visible on touch screens, which can't hover)
//  danger        red icon and title, for destructive actions
const SettingsRow = ({ icon: Icon, title, description, control, to, onClick, soon = false, danger = false }) => {
    const pressable = !soon && (to || onClick);
    const Tag = pressable ? (to ? Link : "button") : "div";
    const tagProps = !pressable ? {} : to ? { to } : { type: "button", onClick };

    return (
        <div className="group relative first:rounded-t-2xl last:rounded-b-2xl">
            <Tag {...tagProps} aria-disabled={soon || undefined}
                className={cn("flex w-full items-center gap-4 rounded-[inherit] px-5 py-4 text-left medium:px-6 pointer-coarse:min-h-16",
                    pressable && "focus-ring cursor-pointer transition-colors hover:bg-page/60 focus-visible:bg-page/60",
                    soon && "cursor-not-allowed opacity-60")}>
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-full bg-page shadow-inset-deep", danger ? "text-danger" : "text-ink-2")}>
                    <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm font-medium", danger ? "text-danger-strong" : "text-ink")}>{title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{description}</span>
                    {soon && <span className="micro mt-1.5 hidden pointer-coarse:block">Coming soon</span>}
                </span>
                {control ?? ((to || onClick) && <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden="true" />)}
            </Tag>
            {soon && (
                <span role="tooltip" className="micro pointer-events-none absolute right-5 top-0 z-10 -translate-y-1/2 rounded-full bg-ink px-3 py-1 text-on-ink opacity-0 shadow-soft transition-opacity duration-150 group-hover:opacity-100 pointer-coarse:hidden medium:right-6">
                    Coming Soon
                </span>
            )}
        </div>
    );
}

export default SettingsRow;
