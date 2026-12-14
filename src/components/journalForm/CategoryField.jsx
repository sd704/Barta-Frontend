import SelectField from "./SelectField";
import { Input } from "../common/Field";
import { CATEGORIES, CUSTOM_CATEGORY } from "../../utils/journalMeta";

const OPTIONS = [...CATEGORIES, { value: CUSTOM_CATEGORY, label: "+ Custom category…" }];

// Preset categories, or CUSTOM_CATEGORY with a free text input below
const CategoryField = ({ category, onCategory, custom, onCustom, autoFocusCustom = false }) => {
    return (
        <div className="flex flex-col gap-4">
            <SelectField label="Category" value={category} onChange={onCategory} options={OPTIONS} />
            {category === CUSTOM_CATEGORY && (
                <Input required autoFocus={autoFocusCustom} value={custom} onChange={(e) => onCustom(e.target.value)}
                    placeholder="Your category" aria-label="Custom category" />
            )}
        </div>
    );
}

export default CategoryField;
