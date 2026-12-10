import Segmented from "./Segmented";

const CommentsField = ({ value, onChange }) => {
    return (
        <div>
            <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Comments</span>
            <Segmented value={value ? "on" : "off"} onChange={(v) => onChange(v === "on")}
                options={[{ value: "on", label: "Allowed" }, { value: "off", label: "Not allowed" }]} />
        </div>
    );
}

export default CommentsField;
