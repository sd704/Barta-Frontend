import SelectField from "./SelectField";
import { fieldCls, CATEGORIES, CUSTOM_CATEGORY } from "../../utils/journalMeta";

const OPTIONS = [...CATEGORIES, { value: CUSTOM_CATEGORY, label: "+ Custom category…" }];

// Preset categories, or CUSTOM_CATEGORY with a free text input below
const CategoryField = ({ category, onCategory, custom, onCustom, autoFocusCustom = false }) => {
    return (
        <div className="space-y-2">
            <SelectField label="Category" value={category} onChange={onCategory} options={OPTIONS} />
            {category === CUSTOM_CATEGORY && (
                <input required autoFocus={autoFocusCustom} value={custom} onChange={(e) => onCustom(e.target.value)}
                    placeholder="Your category" aria-label="Custom category" className={fieldCls} />
            )}
        </div>
    );
}

export default CategoryField;
