import Field from "./Field";
import { Input } from "../common/Field";

const TextField = ({ label, value, onChange, placeholder, required = false }) => {
    return (
        <Field label={label}>
            <Input required={required} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        </Field>
    );
}

export default TextField;
