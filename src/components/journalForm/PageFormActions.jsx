import Button from "../common/Button";

// Cancel link + submit button at the bottom of the full-page forms. busy: disables submit while the request runs
const PageFormActions = ({ cancelTo, label, busy = false }) => {
    return (
        <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-divider pt-6">
            <Button variant="ghost" to={cancelTo}>Cancel</Button>
            <Button type="submit" disabled={busy}>{label}</Button>
        </div>
    );
}

export default PageFormActions;
