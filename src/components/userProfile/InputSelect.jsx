import InputFrame from "../common/InputFrame"
import { neuInputCls } from "../../utils/neuStyles"

// options: { [value]: label }
const InputSelect = ({ label, value, options, onChange, disabled = false, accent = false }) => {
    return (
        <InputFrame label={label}>
            <select disabled={disabled} value={value} name={label} id={label} onChange={(e) => onChange(e.target.value)}
                className={`${neuInputCls(accent)} ${disabled ? "appearance-none" : ""}`}>
                {Object.keys(options).map(i => <option key={i} value={i}>{options[i]}</option>)}
            </select>
        </InputFrame>
    )
}

export default InputSelect
