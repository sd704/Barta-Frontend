import InputFrame from "../common/InputFrame"
import { neuInputCls } from "../../utils/neuStyles"

const InputTextArea = ({ label, value, rows, onChange, placeholder, readOnly = false, disabled = false, accent = false }) => {
    return (
        <InputFrame label={label}>
            <textarea readOnly={readOnly} disabled={disabled} value={value} name={label} id={label} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows}
                className={neuInputCls(accent)} />
        </InputFrame>
    )
}

export default InputTextArea
