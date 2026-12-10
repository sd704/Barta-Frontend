// Same look as the status filter tabs in JournalFeed
const Segmented = ({ value, onChange, options }) => {
    return (
        <div className="inline-flex flex-wrap gap-1 rounded-sm bg-zinc-100 p-1 border border-zinc-300">
            {options.map((o) => (
                <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
                    className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-xs px-3 py-1.5 transition-colors cursor-pointer ${value === o.value
                        ? "bg-white text-[#18181b] shadow-sm border border-black/8"
                        : "border border-transparent text-[#71717a] hover:text-[#18181b]"
                        }`}>
                    {o.label}
                </button>
            ))}
        </div>
    );
}

export default Segmented;
