import { Trash2 } from "lucide-react";
import Button from "./Button";

// Red confirm pill of delete dialogs
const DangerButton = ({ onClick, children }) => {
    return <Button variant="danger" icon={Trash2} onClick={onClick}>{children}</Button>;
}

export default DangerButton;
