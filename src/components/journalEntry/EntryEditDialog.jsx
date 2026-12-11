import { useState } from "react";
import Modal from "../common/Modal";
import EditButton from "../journalForm/EditButton";
import EntryEditForm from "./EntryEditForm";

// Owner only: renders nothing on other people's journeys
const EntryEditDialog = ({ journey, entry }) => {
    const [open, setOpen] = useState(false);
    if (journey.owner) return null;

    return (
        <>
            <EditButton onClick={() => setOpen(true)} label="Edit entry" round />

            <Modal open={open} onClose={() => setOpen(false)} title="Edit entry" description="Changes last for this demo session only." className="max-w-3xl">
                <EntryEditForm journey={journey} entry={entry} close={() => setOpen(false)} />
            </Modal>
        </>
    );
}

export default EntryEditDialog;
