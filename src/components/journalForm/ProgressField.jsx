import ProgressRing from "../common/ProgressRing";
import FieldLabel from "./FieldLabel";
import { Input } from "../common/Field";

const ProgressField = ({ value, onChange }) => {
    const set = (n) => onChange(Math.max(0, Math.min(100, Math.round(n || 0))));
    return (
        <div>
            <FieldLabel>Journey progress update</FieldLabel>
            <div className="flex flex-col items-center gap-6 rounded-2xl bg-card p-5 medium:flex-row">
                <ProgressRing value={value} size={96} />
                <div className="flex w-full flex-1 flex-col gap-3">
                    <input type="range" min={0} max={100} value={value} onChange={(e) => set(+e.target.value)} aria-label="Progress slider" className="w-full accent-accent" />
                    <div className="flex items-center gap-2">
                        <Input type="number" min={0} max={100} value={value} onChange={(e) => set(+e.target.value)} aria-label="Progress percent" className="w-24" />
                        <span className="micro">% complete</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProgressField;
