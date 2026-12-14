import cn from "../../utils/cn";

// color / trackColor are stroke-* classes
const ProgressRing = ({ value, size = 96, stroke = 6, color = "stroke-accent-hi", trackColor = "stroke-page" }) => {

    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (value / 100) * c;
    const done = value >= 100;

    return (
        <div className="relative" style={{ width: size, height: size }}>

            {/* Fills the whole circle with orange once the journey is 100% complete */}
            <div className={cn("absolute inset-0 rounded-full bg-accent transition duration-500 ease-out-expo", done ? "opacity-100 scale-100" : "opacity-0 scale-90")} />

            <svg width={size} height={size} className="relative -rotate-90">
                <circle cx={size / 2} cy={size / 2} r={r} className={done ? "stroke-accent" : trackColor} strokeWidth={stroke} fill="none" style={{ transition: "stroke 300ms" }} />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    className={done ? "stroke-accent" : color}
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
                    <div className={cn("font-mono text-lg font-semibold tracking-tighter tabular-nums transition-colors duration-300", done && "text-on-accent")}>{value}%</div>
                    <div className={cn("micro -mt-0.5 transition-colors duration-300", done && "text-on-accent")}>Complete</div>
                </div>
            </div>
        </div>
    );
}

export default ProgressRing;
