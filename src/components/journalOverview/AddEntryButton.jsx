import { Plus } from "lucide-react";
import Button from "../common/Button";

const AddEntryButton = ({ slug }) => {
    return <Button to={`/journal/${slug}/new-entry`} icon={Plus} className="px-4">Add Entry</Button>;
}

export default AddEntryButton;
