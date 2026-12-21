import { Plus } from "lucide-react";
import Button from "../common/Button";

const AddEntryButton = ({ journalId }) => {
    return <Button to={`/journal/${journalId}/new-entry`} icon={Plus} className="px-4">Add Entry</Button>;
}

export default AddEntryButton;
