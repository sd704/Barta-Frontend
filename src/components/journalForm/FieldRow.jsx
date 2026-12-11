// Two fields side by side from sm up
const FieldRow = ({ className = "gap-6", children }) => {
    return <div className={`grid sm:grid-cols-2 ${className}`}>{children}</div>;
}

export default FieldRow;
