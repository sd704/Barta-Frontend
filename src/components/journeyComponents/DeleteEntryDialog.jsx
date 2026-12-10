import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Trash2, TriangleAlert } from "lucide-react";
import Modal from "./Modal";
import useComments from "../../hooks/useComments";
import { removeEntry } from "../../utils/journalEdits";
import { journeySaved } from "../../redux/journalSlice";

// Owner only: renders nothing on other people's journeys. Round, icon-only trigger.
const DeleteEntryDialog = ({ journey, entry }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const { total: commentCount } = useComments(`entry:${journey.slug}:${entry.id}`, entry.comments);
    if (journey.owner) return null;

    const confirmDelete = () => {
        const next = removeEntry(journey, entry.id);
        // Leave the page first so the deleted entry never flashes as "not found"
        navigate("/journal/deleted", { state: { kind: "entry", title: entry.title, journeyTitle: journey.title, journeySlug: journey.slug } });
        dispatch(journeySaved(next));
    };

    return (
        <>
            <button type="button" onClick={() => setOpen(true)} aria-label="Delete entry" title="Delete entry"
                className="grid size-9 place-items-center rounded-full bg-zinc-100 border border-zinc-300 text-[#71717a] hover:border-red-500 hover:text-red-600 transition-colors cursor-pointer">
                <Trash2 className="size-4" strokeWidth={2.25} />
            </button>

            <Modal open={open} onClose={() => setOpen(false)} title="Delete this entry?" className="max-w-md">
                <div className="space-y-4">
                    <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-red-600">
                        <TriangleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={2.25} />
                        <span>
                            You are about to delete “{entry.title}”. Deleting this entry will permanently remove its content
                            {commentCount > 0 && <> and {commentCount} {commentCount === 1 ? "comment" : "comments"}</>} from “{journey.title}”.
                            {" "}This action cannot be undone.
                        </span>
                    </p>

                    <div className="flex justify-end gap-2 border-t border-black/8 pt-4">
                        <button type="button" autoFocus onClick={() => setOpen(false)}
                            className="rounded-sm px-3 py-2 text-sm font-medium text-[#71717a] hover:bg-zinc-300/60 hover:text-[#18181b] transition-colors">Keep</button>
                        <button type="button" onClick={confirmDelete}
                            className="inline-flex items-center gap-2 rounded-sm bg-red-600 py-2 pl-2 pr-3 text-sm font-medium text-white hover:bg-red-700 transition-colors">
                            <Trash2 className="size-4" strokeWidth={2.25} /> Delete this entry
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
}

export default DeleteEntryDialog;
