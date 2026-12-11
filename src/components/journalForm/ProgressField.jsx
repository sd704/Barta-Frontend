import ProgressRing from "../common/ProgressRing";
import { fieldCls } from "../../utils/journalMeta";

const ProgressField = ({ value, onChange }) => {
    const set = (n) => onChange(Math.max(0, Math.min(100, Math.round(n || 0))));
    return (
        <div>
            <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Journey progress update</span>
            <div className="flex flex-col items-center gap-5 rounded-md bg-zinc-100 p-5 sm:flex-row">
                <ProgressRing value={value} size={96} />
                <div className="w-full flex-1 space-y-3">
                    <input type="range" min={0} max={100} value={value} onChange={(e) => set(+e.target.value)} aria-label="Progress slider" className="w-full accent-[#ff5c35]" />
                    <div className="flex items-center gap-2">
                        <input type="number" min={0} max={100} value={value} onChange={(e) => set(+e.target.value)} aria-label="Progress percent"
                            className={`${fieldCls} w-24! font-mono`} />
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">% complete</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProgressField;
