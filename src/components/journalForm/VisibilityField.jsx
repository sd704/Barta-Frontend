import FieldLabel from "./FieldLabel";
import Segmented from "../common/Segmented";
import { VISIBILITY_OPTIONS, visibilityMeta } from "../../utils/journalMeta";

// Journal visibility values with the short labels, so all five fit on one Segmented
const JOURNAL_VISIBILITY = VISIBILITY_OPTIONS.map((o) => ({ value: o.value, label: visibilityMeta[o.value].label }));

const VisibilityField = ({ value, onChange, options = JOURNAL_VISIBILITY }) => {
    return (
        <div className="min-w-0 max-w-full">
            <FieldLabel>Visibility</FieldLabel>
            <Segmented options={options} value={value} onChange={onChange} label="Visibility" />
        </div>
    );
}

export default VisibilityField;
