import { Link } from "react-router-dom";

// Cancel link + submit button at the bottom of the full-page forms
const PageFormActions = ({ cancelTo, label }) => {
    return (
        <div className="flex justify-end gap-3 border-t border-black/8 pt-6">
            <Link to={cancelTo} className="rounded-sm px-4 py-2 text-sm text-[#71717a] hover:text-[#18181b] transition-colors">Cancel</Link>
            <button type="submit" className="rounded-sm bg-[#18181b] px-4 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">{label}</button>
        </div>
    );
}

export default PageFormActions;
