import { useState } from "react";
import CommentThread from "./CommentThread";
import useComments from "../../hooks/useComments";

// scope -> "journal:slug" or "entry:slug:entryId", base -> seed comments
const CommentsSection = ({ scope, base, heading = "Responses", emptyHint = "No responses yet. Be the first to share a thought.", compact = false }) => {
    const { comments, total, post, reply, edit, remove } = useComments(scope, base);
    const [draft, setDraft] = useState("");

    const submit = () => {
        if (!draft.trim()) return;
        post(draft.trim());
        setDraft("");
    };

    return (
        <section className={`${compact ? "mt-6 pt-6" : "mt-24 pt-12"} border-t border-black/8`}>
            <div className="flex items-end justify-between mb-8">
                <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{heading}</div>

                    {/* Comment Count */}
                    <h3 className="mt-1 text-lg font-medium tracking-tight">
                        {total} {total === 1 ? "comment" : "comments"}
                    </h3>
                </div>
            </div>

            {/* Comment Box */}
            <div className={`rounded-lg bg-zinc-200 border border-zinc-300 shadow-md p-1 ${compact ? "mb-6" : "mb-12"}`}>
                <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(); }}
                    aria-label="Write a comment"
                    placeholder="Share your thoughts…"
                    className="w-full bg-zinc-100 rounded-md p-4 text-sm focus:outline-none min-h-27.5 resize-none"
                />
                <div className="flex items-center justify-between px-2 py-1.5">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Ctrl + Enter to post · Be kind</span>
                    <button type="button" onClick={submit} disabled={!draft.trim()}
                        className="rounded-sm bg-[#18181b] text-[#f4f3f0] px-3 py-1.5 text-xs font-medium hover:bg-[#18181b]/90 disabled:opacity-40 transition-colors">
                        Post comment
                    </button>
                </div>
            </div>

            {/* Existing Comments */}
            <div className="space-y-10">
                {comments.length === 0 ? (
                    <p className="text-sm text-[#71717a]">{emptyHint}</p>
                ) : (
                    comments.map((c) => <CommentThread key={c.id} comment={c} onReply={reply} onEdit={edit} onDelete={remove} />)
                )}
            </div>
        </section>
    );
}

export default CommentsSection;
