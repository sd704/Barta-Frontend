import Field from "./Field";
import { fieldCls } from "../../utils/journalMeta";

const TextField = ({ label, value, onChange, placeholder, required = false }) => {
    return (
        <Field label={label}>
            <input required={required} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={fieldCls} />
        </Field>
    );
}

export default TextField;
