import { useState } from "react";
import CommentThread from "./CommentThread";
import Button from "../common/Button";
import useComments from "../../hooks/useComments";
import cn from "../../utils/cn";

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
        <section className={cn(compact ? "mt-6 pt-6" : "mt-16 pt-12", "border-t border-divider")}>
            <div className="flex items-end justify-between mb-8">
                <div>
                    <div className="micro">{heading}</div>

                    {/* Comment Count */}
                    <h3 className="mt-1 text-lg font-medium tracking-tight text-ink">
                        {total} {total === 1 ? "comment" : "comments"}
                    </h3>
                </div>
            </div>

            {/* Comment Box */}
            <div className={cn("rounded-2xl border border-divider bg-page p-1 shadow-md", compact ? "mb-6" : "mb-12")}>
                <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(); }}
                    aria-label="Write a comment"
                    placeholder="Share your thoughts…"
                    className="w-full min-h-28 resize-none rounded-xl bg-card p-4 text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-1.5">
                    <span className="micro"><span className="pointer-coarse:hidden">Ctrl + Enter to post · </span>Be kind</span>
                    <Button size="sm" onClick={submit} disabled={!draft.trim()} className="ml-auto">Post comment</Button>
                </div>
            </div>

            {/* Existing Comments */}
            <div className={cn("flex flex-col gap-3", comments.length > 0 && "rounded-3xl bg-page p-2 medium:p-8")}>
                {comments.length === 0 ? (
                    <p className="text-sm text-muted">{emptyHint}</p>
                ) : (
                    comments.map((c) => <CommentThread key={c.id} comment={c} onReply={reply} onEdit={edit} onDelete={remove} />)
                )}
            </div>
        </section>
    );
}

export default CommentsSection;
