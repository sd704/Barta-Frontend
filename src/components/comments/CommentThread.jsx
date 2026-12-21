import { useState } from "react";
import { CornerDownRight, Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import { isMine } from "../../utils/commentEdits";
import cn from "../../utils/cn";
import Modal from "../common/Modal";
import Button from "../common/Button";
import DialogFooter from "../common/DialogFooter";
import DangerButton from "../common/DangerButton";

const actionCls = "micro inline-flex items-center gap-1.5 transition-colors pointer-coarse:min-h-11";
const boxCls = "rounded-2xl border border-divider bg-page p-1";
const boxFieldCls = "w-full min-h-18 resize-none rounded-xl bg-card p-3 text-sm text-ink placeholder:text-muted focus:outline-none";

// onReply / onEdit / onDelete may return a promise of false to keep the box open (the request failed).
// canModerate + onHide(id, isHidden): the journal author hides or shows a comment.
// repliesSlot: replaces the nested comment.replies, for replies loaded on demand
const CommentThread = ({ comment, depth = 0, onReply, onEdit, onDelete, onHide, canModerate = false, repliesSlot }) => {
    const [replyOpen, setReplyOpen] = useState(false);
    const [replyText, setReplyText] = useState("");
    const [editing, setEditing] = useState(false);
    const [editText, setEditText] = useState(comment.body);
    const [confirming, setConfirming] = useState(false);

    const mine = comment.isMine ?? isMine(comment);
    const replyCount = comment.replies?.length ?? comment.replyCount ?? 0;

    const sendReply = async () => {
        if (!replyText.trim()) return;
        if (await onReply(comment.id, replyText.trim()) === false) return;
        setReplyText("");
        setReplyOpen(false);
    };

    const save = async () => {
        if (!editText.trim()) return;
        if (await onEdit(comment.id, editText.trim()) === false) return;
        setEditing(false);
    };

    return (
        <div className={depth > 0 ? "pl-6 medium:pl-8 border-l border-divider" : "p-4"}>
            <div className="flex gap-4">

                {/* User Initials/Avatar */}
                <div className="grid size-8 shrink-0 place-items-center rounded-full border border-divider bg-card">
                    <span className="micro text-ink">{comment.initials}</span>
                </div>

                <div className="flex-1 min-w-0">

                    {/* Marcus 2H Ago */}
                    <div className="flex flex-wrap items-center gap-x-2 mb-1">
                        <span className="text-sm font-medium break-words text-ink">{comment.author}</span>
                        <span className="micro">{comment.timeAgo}{comment.edited ? " · edited" : ""}</span>
                        {comment.isHidden && <span className="micro flex items-center gap-1 text-warning"><EyeOff className="size-3" aria-hidden="true" /> Hidden from readers</span>}
                    </div>

                    {/* Comment Body / Edit Box */}
                    {editing ? (
                        <div className={cn("mt-1", boxCls)}>
                            <textarea autoFocus value={editText} onChange={(e) => setEditText(e.target.value)} aria-label={`Edit comment by ${comment.author}`}
                                onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save(); }}
                                className={boxFieldCls} />
                            <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 py-1">
                                <span className="micro pointer-coarse:hidden">Ctrl + Enter to save</span>
                                <div className="ml-auto flex items-center gap-2">
                                    <Button variant="ghost" size="sm" onClick={() => { setEditing(false); setEditText(comment.body); }}>Cancel</Button>
                                    <Button size="sm" onClick={save} disabled={!editText.trim()}>Save</Button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            {comment.replyTo && <div className="micro mb-1 flex items-center gap-1.5"><CornerDownRight className="size-3" aria-hidden="true" />Replying to {comment.replyTo}</div>}
                            <p className="text-sm text-ink/85 leading-relaxed whitespace-pre-wrap break-words">{comment.body}</p>
                        </>
                    )}

                    {/* Reply / Edit / Delete */}
                    <div className="mt-2 flex items-center gap-4 flex-wrap">
                        <button type="button" onClick={() => setReplyOpen((o) => !o)} className={cn(actionCls, "hover:text-accent")}>
                            <CornerDownRight className="size-3" aria-hidden="true" />{replyOpen ? "Cancel" : "Reply"}
                        </button>
                        {canModerate && onHide && (
                            <button type="button" onClick={() => onHide(comment.id, !comment.isHidden)} className={cn(actionCls, "hover:text-ink")}>
                                {comment.isHidden ? <Eye className="size-3" aria-hidden="true" /> : <EyeOff className="size-3" aria-hidden="true" />}
                                {comment.isHidden ? "Unhide" : "Hide"}
                            </button>
                        )}
                        {mine && !editing && (
                            <>
                                <button type="button" onClick={() => { setEditText(comment.body); setEditing(true); }} className={cn(actionCls, "hover:text-ink")}>
                                    <Pencil className="size-3" aria-hidden="true" /> Edit
                                </button>
                                <button type="button" onClick={() => setConfirming(true)} className={cn(actionCls, "hover:text-danger")}>
                                    <Trash2 className="size-3" aria-hidden="true" /> Delete
                                </button>
                            </>
                        )}
                    </div>

                    {/* Reply Box */}
                    {replyOpen && (
                        <div className={cn("mt-3", boxCls)}>
                            <textarea autoFocus value={replyText} onChange={(e) => setReplyText(e.target.value)} aria-label={`Reply to ${comment.author}`}
                                onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendReply(); }}
                                placeholder={`Reply to ${comment.author}…`}
                                className={boxFieldCls} />
                            <div className="flex justify-end px-1.5 py-1">
                                <Button size="sm" onClick={sendReply} disabled={!replyText.trim()}>Reply</Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete confirmation, same dim-background dialog as Edit entry */}
            <Modal open={confirming} onClose={() => setConfirming(false)} title={`Delete this ${depth > 0 ? "reply" : "comment"}?`} className="max-w-sm"
                description={replyCount ? "Its replies will be deleted too." : undefined}>
                <DialogFooter onCancel={() => setConfirming(false)} cancelLabel="Keep" focusCancel divider={false}>
                    <DangerButton onClick={() => { onDelete(comment.id); setConfirming(false); }}>Delete</DangerButton>
                </DialogFooter>
            </Modal>

            {repliesSlot ?? (comment.replies && comment.replies.length > 0 && (
                <div className="mt-6 space-y-6">
                    {comment.replies.map((r) => (<CommentThread key={r.id} comment={r} depth={depth + 1} onReply={onReply} onEdit={onEdit} onDelete={onDelete} />))}
                </div>
            ))}
        </div>
    );
}

export default CommentThread;
