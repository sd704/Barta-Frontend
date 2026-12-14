import { Pencil } from "lucide-react";
import IconButton from "../common/IconButton";

// Round icon-only edit button, the twin of the delete button beside it
const EditButton = ({ onClick, label = "Edit", size = "sm" }) => {
    return <IconButton icon={Pencil} label={label} variant="plain" size={size} onClick={onClick} />;
}

export default EditButton;
