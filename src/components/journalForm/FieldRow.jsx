import cn from "../../utils/cn";

// Two fields side by side from sm up
const FieldRow = ({ className, children }) => {
    return <div className={cn("grid gap-4 medium:grid-cols-2", className)}>{children}</div>;
}

export default FieldRow;
