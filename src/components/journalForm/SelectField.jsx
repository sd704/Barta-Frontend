import Field from "./Field";
import { fieldCls } from "../../utils/journalMeta";

// options: strings or [{ value, label }]
const SelectField = ({ label, value, onChange, options, capitalize = false }) => {
    return (
        <Field label={label}>
            <select value={value} onChange={(e) => onChange(e.target.value)} className={`${fieldCls} ${capitalize ? "capitalize" : ""}`}>
                {options.map((o) => typeof o === "string"
                    ? <option key={o} value={o}>{o}</option>
                    : <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
        </Field>
    );
}

export default SelectField;
