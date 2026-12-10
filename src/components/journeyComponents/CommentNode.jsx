import { useState } from "react";
import { CornerDownRight, Pencil, Trash2 } from "lucide-react";
import { isMine } from "../../utils/commentEdits";
import Modal from "./Modal";

const actionCls = "inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] transition-colors";

const CommentNode = ({ comment, depth = 0, onReply, onEdit, onDelete }) => {
    const [replyOpen, setReplyOpen] = useState(false);
    const [replyText, setReplyText] = useState("");
    const [editing, setEditing] = useState(false);
    const [editText, setEditText] = useState(comment.body);
    const [confirming, setConfirming] = useState(false);

    const sendReply = () => {
        if (!replyText.trim()) return;
        onReply(comment.id, replyText.trim());
        setReplyText("");
        setReplyOpen(false);
    };

    const save = () => {
        if (!editText.trim()) return;
        onEdit(comment.id, editText.trim());
        setEditing(false);
    };

    return (
        <div className={depth > 0 ? "pl-6 sm:pl-8 border-l border-black/8" : ""}>
            <div className="flex gap-4">

                {/* User Initials/Avatar */}
                <div className="grid size-8 shrink-0 place-items-center rounded-full bg-zinc-100 border border-black/8">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">{comment.initials}</span>
                </div>

                <div className="flex-1 min-w-0">

                    {/* Marcus 2H Ago */}
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{comment.author}</span>
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{comment.timeAgo}{comment.edited ? " · edited" : ""}</span>
                    </div>

                    {/* Comment Body / Edit Box */}
                    {editing ? (
                        <div className="mt-1 rounded-lg bg-zinc-200 border border-zinc-300 p-1">
                            <textarea autoFocus value={editText} onChange={(e) => setEditText(e.target.value)} aria-label={`Edit comment by ${comment.author}`}
                                onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save(); }}
                                className="w-full min-h-18 resize-none rounded-md bg-zinc-100 p-3 text-sm focus:outline-none" />
                            <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 py-1">
                                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Ctrl + Enter to save</span>
                                <div className="flex items-center gap-2">
                                    <button type="button" onClick={() => { setEditing(false); setEditText(comment.body); }}
                                        className="rounded-sm px-3 py-1.5 text-xs font-medium text-[#71717a] hover:text-[#18181b] transition-colors">Cancel</button>
                                    <button type="button" onClick={save} disabled={!editText.trim()}
                                        className="rounded-sm bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#f4f3f0] disabled:opacity-40">Save</button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-[#18181b]/85 leading-relaxed whitespace-pre-wrap">{comment.body}</p>
                    )}

                    {/* Reply / Edit / Delete */}
                    <div className="mt-2 flex items-center gap-4 flex-wrap">
                        <button type="button" onClick={() => setReplyOpen((o) => !o)} className={`${actionCls} hover:text-[#ff5c35]`}>
                            <CornerDownRight className="size-3" />{replyOpen ? "Cancel" : "Reply"}
                        </button>
                        {isMine(comment) && !editing && (
                            <>
                                <button type="button" onClick={() => { setEditText(comment.body); setEditing(true); }} className={`${actionCls} hover:text-[#18181b]`}>
                                    <Pencil className="size-3" /> Edit
                                </button>
                                <button type="button" onClick={() => setConfirming(true)} className={`${actionCls} hover:text-[#ef4444]`}>
                                    <Trash2 className="size-3" /> Delete
                                </button>
                            </>
                        )}
                    </div>

                    {/* Reply Box */}
                    {replyOpen && (
                        <div className="mt-3 rounded-lg bg-zinc-200 border border-zinc-300 p-1">
                            <textarea autoFocus value={replyText} onChange={(e) => setReplyText(e.target.value)} aria-label={`Reply to ${comment.author}`}
                                onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendReply(); }}
                                placeholder={`Reply to ${comment.author}…`}
                                className="w-full min-h-18 resize-none rounded-md bg-zinc-100 p-3 text-sm focus:outline-none" />
                            <div className="flex justify-end px-1.5 py-1">
                                <button type="button" onClick={sendReply} disabled={!replyText.trim()}
                                    className="rounded-sm bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#f4f3f0] disabled:opacity-40">Reply</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete confirmation, same dim-background dialog as Edit entry */}
            <Modal open={confirming} onClose={() => setConfirming(false)} title={`Delete this ${depth > 0 ? "reply" : "comment"}?`} className="max-w-sm"
                description={comment.replies?.length ? "Its replies will be deleted too." : undefined}>
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setConfirming(false)} autoFocus
                        className="rounded-sm px-3 py-2 text-sm font-medium text-[#71717a] hover:bg-zinc-300/60 hover:text-[#18181b] transition-colors">Keep</button>
                    <button type="button" onClick={() => { onDelete(comment.id); setConfirming(false); }}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#ef4444] py-2 pl-2 pr-3 text-sm font-medium text-white hover:bg-[#dc2626] transition-colors">
                        <Trash2 className="size-4" strokeWidth={2.25} /> Delete
                    </button>
                </div>
            </Modal>

            {comment.replies && comment.replies.length > 0 && (
                <div className="mt-6 space-y-6">
                    {comment.replies.map((r) => (<CommentNode key={r.id} comment={r} depth={depth + 1} onReply={onReply} onEdit={onEdit} onDelete={onDelete} />))}
                </div>
            )}
        </div>
    );
}

export default CommentNode;
