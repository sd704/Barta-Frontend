import FieldLabel from "./FieldLabel";
import Segmented from "../common/Segmented";

const OPTIONS = [{ value: "on", label: "Allowed" }, { value: "off", label: "Not allowed" }];

const CommentsField = ({ value, onChange }) => {
    return (
        <div>
            <FieldLabel>Comments</FieldLabel>
            <Segmented options={OPTIONS} value={value ? "on" : "off"} onChange={(v) => onChange(v === "on")} label="Comments" />
        </div>
    );
}

export default CommentsField;
