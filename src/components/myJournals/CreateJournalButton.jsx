import { Plus } from "lucide-react";
import Button from "../common/Button";

const CreateJournalButton = () => {
    return (
        <Button to="/journal/new" icon={Plus} className="px-4">Create Journey</Button>
    );
}

export default CreateJournalButton;
