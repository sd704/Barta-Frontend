import Field from "./Field";
import { fieldCls } from "../../utils/journalMeta";

const TextAreaField = ({ label, value, onChange, placeholder, rows = 3, maxLength }) => {
    return (
        <Field label={label}>
            <textarea rows={rows} maxLength={maxLength} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
                className={`${fieldCls} resize-none`} />
        </Field>
    );
}

export default TextAreaField;
