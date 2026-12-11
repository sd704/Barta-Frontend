import { ChevronDown } from "lucide-react";

// options: [{ value, label }]
const SortSelect = ({ value, onChange, options }) => {
    return (
        <div className="relative inline-flex h-[39px] items-center rounded-sm bg-zinc-100 px-3 border border-zinc-300 hover:border-zinc-500 transition-colors cursor-pointer">
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Sort:</span>
            <select aria-label="Sort" value={value} onChange={(e) => onChange(e.target.value)}
                className="appearance-none bg-zinc-100 font-mono text-[12px] font-medium pl-3 pr-5 focus:outline-none cursor-pointer">
                {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="size-3.5 text-[#71717a] pointer-events-none absolute right-2.5" />
        </div>
    );
}

export default SortSelect;
