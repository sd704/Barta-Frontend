import InputFrame from "./InputFrame"
import { neuInputCls } from "../../utils/neuStyles"

const InputBox = ({ label, type, value, onChange, placeholder, readOnly = false, disabled = false, accent = false }) => {
    return (
        <InputFrame label={label}>
            <input readOnly={readOnly} disabled={disabled} type={type} value={value} name={label} id={label} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
                className={neuInputCls(accent)} />
        </InputFrame>
    )
}

export default InputBox
