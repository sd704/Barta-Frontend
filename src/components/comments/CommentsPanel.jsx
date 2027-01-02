import { useState } from "react";
import Button from "../common/Button";
import cn from "../../utils/cn";

// Heading, comment box and the list. renderThread(comment) draws one top-level comment with its replies.
// onPost(text) may return false to keep the draft (the request failed).
// canPost: false hides the box and shows closedNote, existing comments stay readable
// footer: shown under the comments, inside their box
const CommentsPanel = ({ comments, total, onPost, renderThread, footer, canPost = true, closedNote = "New comments are turned off.",
    heading = "Responses", emptyHint = "No responses yet. Be the first to share a thought.", compact = false, busy = false }) => {
    const [draft, setDraft] = useState("");

    const submit = async () => {
        if (!draft.trim() || busy) return;
        const ok = await onPost(draft.trim());
        if (ok !== false) setDraft("");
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
            {canPost ? (
                <div className={cn("rounded-2xl border border-divider bg-page p-1 shadow-md", compact ? "mb-6" : "mb-12")}>
                    <textarea
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(); }}
                        aria-label="Write a comment"
                        placeholder="Share your thoughts…"
                        maxLength={2000}
                        className="w-full min-h-28 resize-none rounded-xl bg-card p-4 text-sm text-ink placeholder:text-muted focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-1.5">
                        <span className="micro"><span className="pointer-coarse:hidden">Ctrl + Enter to post · </span>Be kind</span>
                        <Button size="sm" onClick={submit} disabled={!draft.trim() || busy} className="ml-auto">Post comment</Button>
                    </div>
                </div>
            ) : (
                <p className={cn("text-sm text-muted", compact ? "mb-6" : "mb-12")}>{closedNote}</p>
            )}

            {/* Existing Comments */}
            <div className={cn("flex flex-col gap-3", comments.length > 0 && "rounded-3xl bg-page p-2 medium:p-8")}>
                {comments.length === 0 ? (
                    canPost && <p className="text-sm text-muted">{emptyHint}</p>
                ) : (
                    comments.map(renderThread)
                )}
                {footer}
            </div>
        </section>
    );
}

export default CommentsPanel;
