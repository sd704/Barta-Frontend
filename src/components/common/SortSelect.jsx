import { ChevronDown } from "lucide-react";
import cn from "../../utils/cn";

// Same pressed-in pill as SearchField. options: [{ value, label }]
const SortSelect = ({ value, onChange, options, className }) => {
    return (
        <label className={cn("relative inline-flex h-11 min-w-0 max-w-full shrink-0 cursor-pointer select-none items-center rounded-full bg-page pl-4 pr-12 shadow-inset transition-shadow duration-200 focus-within:shadow-inset-focus", className)}>
            <span className="font-mono text-sm text-muted">Sort:</span>
            <select aria-label="Sort" value={value} onChange={(e) => onChange(e.target.value)}
                className="min-w-0 cursor-pointer appearance-none truncate bg-transparent pl-2 font-mono text-sm text-ink outline-none">
                {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 size-3.5 text-muted" aria-hidden="true" />
        </label>
    );
}

export default SortSelect;
