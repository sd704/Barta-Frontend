// Row of toggle buttons used for tabs and filters (Feed, Library, Journal, Followers, forms)
// options: [{ value, label, Icon?, badge? }]
const TabBar = ({ options, value, onChange, label, className = "inline-flex" }) => {
    return (
        <div role="group" aria-label={label} className={`${className} items-center gap-1 rounded-sm bg-zinc-100 p-1 border border-zinc-300`}>
            {options.map((o) => {
                const active = o.value === value;
                return (
                    <button key={o.value} type="button" aria-pressed={active} onClick={() => onChange(o.value)}
                        className={`flex shrink-0 items-center gap-1.5 rounded-xs px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer ${active
                            ? "bg-white text-[#18181b] shadow-sm border border-black/8"
                            : "border border-transparent text-[#71717a] hover:text-[#18181b]"
                            }`}>
                        {o.Icon && <o.Icon className="size-3" />}
                        {o.label}
                        {o.badge !== undefined && <span className={active ? "text-orange-600" : ""}>{o.badge}</span>}
                    </button>
                );
            })}
        </div>
    );
}

export default TabBar;
