const ProgressRing = ({ value, size = 96, stroke = 6, color = "#ff5c35", trackColor = "#e4e4e7" }) => {

    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (value / 100) * c;
    const done = value >= 100;

    return (
        <div className="relative" style={{ width: size, height: size }}>

            {/* Fills the whole circle with orange once the journey is 100% complete */}
            <div className={`absolute inset-0 rounded-full bg-orange-600 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${done ? "opacity-100 scale-100" : "opacity-0 scale-90"}`} />

            <svg width={size} height={size} className="relative -rotate-90">
                <circle cx={size / 2} cy={size / 2} r={r} stroke={done ? "#ea580c" : trackColor} strokeWidth={stroke} fill="none" style={{ transition: "stroke 300ms" }} />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    stroke={done ? "#ea580c" : color}
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={c}
                    strokeDashoffset={offset}
                    style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.16,1,0.3,1), stroke 300ms" }}
                />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                    <div className={`font-mono text-lg font-semibold tracking-tighter tabular-nums transition-colors duration-300 ${done ? "text-white" : ""}`}>{value}%</div>
                    <div className={`font-mono font-semibold tracking-[0.18em] uppercase text-[8px] -mt-0.5 transition-colors duration-300 ${done ? "text-white" : "text-[#71717a]"}`}>Complete</div>
                </div>
            </div>
        </div>
    );
}

export default ProgressRing;
