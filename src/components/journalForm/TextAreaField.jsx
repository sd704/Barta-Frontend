import Field from "./Field";
import { TextArea } from "../common/Field";

const TextAreaField = ({ label, value, onChange, placeholder, rows = 3, maxLength, required = false }) => {
    return (
        <Field label={label}>
            <TextArea rows={rows} maxLength={maxLength} required={required} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        </Field>
    );
}

export default TextAreaField;
