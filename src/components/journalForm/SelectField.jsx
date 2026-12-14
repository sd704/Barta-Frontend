import Field from "./Field";
import { Select } from "../common/Field";

// options: strings or [{ value, label }]
const SelectField = ({ label, value, onChange, options, capitalize = false }) => {
    return (
        <Field label={label}>
            <Select value={value} onChange={(e) => onChange(e.target.value)} className={capitalize ? "capitalize" : undefined}
                options={options.map((o) => typeof o === "string" ? { value: o, label: o } : o)} />
        </Field>
    );
}

export default SelectField;
