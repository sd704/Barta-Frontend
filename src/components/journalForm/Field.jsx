import FieldLabel from "./FieldLabel";

const Field = ({ label, children }) => {
    return (
        <label className="block">
            <FieldLabel>{label}</FieldLabel>
            {children}
        </label>
    );
}

export default Field;
