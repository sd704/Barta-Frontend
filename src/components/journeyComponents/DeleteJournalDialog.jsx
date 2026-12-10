import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Trash2, TriangleAlert } from "lucide-react";
import Modal from "./Modal";
import { journeyDeleted } from "../../redux/journalSlice";

// Owner only: renders nothing on other people's journeys
const DeleteJournalDialog = ({ journey }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    if (journey.owner) return null;

    const confirmDelete = () => {
        navigate("/journal/deleted", { state: { kind: "journal", title: journey.title } });
        dispatch(journeyDeleted(journey.slug));
    };

    return (
        <>
            <button type="button" onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 rounded-sm bg-zinc-100 py-2 pl-2 pr-3 border border-zinc-300 text-[#71717a] hover:border-red-500 hover:text-red-600 transition-colors">
                <Trash2 className="size-4" strokeWidth={2.25} />
                <span className="text-sm font-medium">Delete</span>
            </button>

            <Modal open={open} onClose={() => setOpen(false)} title="Delete this journal?" className="max-w-md">
                <div className="space-y-4">
                    <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-red-600">
                        <TriangleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={2.25} />
                        <span>
                            You are about to delete “{journey.title}”. Deleting this journal will permanently remove all
                            {" "}{journey.entryCount} {journey.entryCount === 1 ? "entry" : "entries"}, every chapter, all comments and its
                            {" "}{journey.followers.toLocaleString()} {journey.followers === 1 ? "follower" : "followers"}. This action cannot be undone.
                        </span>
                    </p>

                    <div className="flex justify-end gap-2 border-t border-black/8 pt-4">
                        <button type="button" autoFocus onClick={() => setOpen(false)}
                            className="rounded-sm px-3 py-2 text-sm font-medium text-[#71717a] hover:bg-zinc-300/60 hover:text-[#18181b] transition-colors">Keep</button>
                        <button type="button" onClick={confirmDelete}
                            className="inline-flex items-center gap-2 rounded-sm bg-red-600 py-2 pl-2 pr-3 text-sm font-medium text-white hover:bg-red-700 transition-colors">
                            <Trash2 className="size-4" strokeWidth={2.25} /> Delete this journal
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
}

export default DeleteJournalDialog;
