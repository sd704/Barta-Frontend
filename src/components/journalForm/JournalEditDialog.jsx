import { useState } from "react";
import Modal from "../common/Modal";
import EditButton from "./EditButton";
import JournalEditForm from "./JournalEditForm";

// Owner only: renders nothing on other people's journeys
const JournalEditDialog = ({ journey }) => {
    const [open, setOpen] = useState(false);
    if (journey.owner) return null;

    return (
        <>
            <EditButton onClick={() => setOpen(true)} />

            <Modal open={open} onClose={() => setOpen(false)} title="Edit journal" description="Changes last for this demo session only." className="max-w-3xl">
                <JournalEditForm journey={journey} close={() => setOpen(false)} />
            </Modal>
        </>
    );
}

export default JournalEditDialog;
