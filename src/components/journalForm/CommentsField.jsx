import FieldLabel from "./FieldLabel";
import TabBar from "../common/TabBar";

const OPTIONS = [{ value: "on", label: "Allowed" }, { value: "off", label: "Not allowed" }];

const CommentsField = ({ value, onChange }) => {
    return (
        <div>
            <FieldLabel>Comments</FieldLabel>
            <TabBar options={OPTIONS} value={value ? "on" : "off"} onChange={(v) => onChange(v === "on")} label="Comments" className="inline-flex flex-wrap" />
        </div>
    );
}

export default CommentsField;
