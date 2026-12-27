import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Bookmark, ChevronDown, Heart, MessageCircle, Share2 } from "lucide-react";
import CommentsSection from "../comments/CommentsSection";
import MarkdownBody from "../common/MarkdownBody";
import EntryHeader from "../common/EntryHeader";
import EntryCover from "../common/EntryCover";
import EntryMarginalia from "../common/EntryMarginalia";
import TagList from "../common/TagList";
import ReadingSurface from "../common/ReadingSurface";
import Button from "../common/Button";
import { author } from "../../mockData/journals";
import useComments from "../../hooks/useComments";
import useImagePreview from "../../hooks/useImagePreview";
import { DUR, EASE_OUT } from "../../utils/animations";
import cn from "../../utils/cn";

const actionCls = "inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm transition-colors pointer-coarse:min-h-11";

// One full entry inside the Feed carousel
const FeedArticle = ({ journey, entry }) => {
    const { pathname, hash } = useLocation(); // so the journey / entry pages link back to the Feed
    const { openImage } = useImagePreview();
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);
    const [commentsOpen, setCommentsOpen] = useState(false);

    const commentScope = `entry:${journey.id}:${entry.id}`;
    const { total: commentCount } = useComments(commentScope, entry.comments);
    const commentsAllowed = entry.commentsAllowed !== false && journey.commentsAllowed !== false;

    const by = journey.owner ?? author;

    return (
        <article className="w-full">
            <nav className="micro mb-8 flex items-center gap-2">
                <Link to="/journal" className="transition-colors hover:text-ink">Journal</Link>
                <span aria-hidden="true">/</span>
                <Link to={`/journal/${journey.id}`} state={{ backTo: pathname + hash }} className="max-w-3xs truncate transition-colors hover:text-accent">{journey.title}</Link>
            </nav>

            <div className="grid grid-cols-1 gap-8 large:cols-3-1">
                <ReadingSurface className="min-w-0" innerClassName="@container">
                    <EntryHeader entry={entry} by={by} as="h2" animate={false} timeZone="UTC" />
                    <EntryCover src={entry.cover ?? journey.cover} alt={`${entry.title} cover`} />

                    <MarkdownBody onImageOpen={openImage}>{entry.body}</MarkdownBody>

                    <TagList tags={entry.tags} className="mt-12" />
                    <EntryMarginalia compact showTags={false} entry={entry} journey={journey} linkState={{ backTo: pathname + hash }} className="mt-8" />

                    {/* Like, Comments, Share, Bookmark */}
                    <div className="mt-12 border-y border-divider py-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <button type="button" onClick={() => setLiked((v) => !v)} aria-pressed={liked} aria-label="Like" title="Like"
                                className={cn(actionCls, liked ? "text-accent" : "text-muted hover:text-accent")}>
                                <Heart className={cn("size-4", liked && "fill-current")} aria-hidden="true" /> <span className="font-mono tabular-nums">{entry.likes + (liked ? 1 : 0)}</span>
                            </button>
                            {commentsAllowed && (
                                <button type="button" onClick={() => setCommentsOpen((o) => !o)} aria-expanded={commentsOpen} aria-controls={`feed-comments-${entry.id}`}
                                    aria-label="Comments" title="Comments"
                                    className={cn(actionCls, "text-muted hover:text-success")}>
                                    <MessageCircle className="size-4" aria-hidden="true" /> <span className="font-mono tabular-nums">{commentCount}</span> <span className="hidden medium:inline">Comments</span>
                                    <ChevronDown className={cn("size-3 transition-transform", commentsOpen && "rotate-180")} aria-hidden="true" />
                                </button>
                            )}
                            <button type="button" aria-label="Share Entry" title="Share Entry" className={cn(actionCls, "justify-center text-muted hover:text-ink pointer-coarse:min-w-11")}>
                                <Share2 className="size-4" aria-hidden="true" />
                            </button>
                            <button type="button" onClick={() => setSaved((v) => !v)} aria-pressed={saved} aria-label="Bookmark" title="Bookmark"
                                className={cn(actionCls, "ml-auto justify-center pointer-coarse:min-w-11", saved ? "text-info" : "text-muted hover:text-info")}>
                                <Bookmark className={cn("size-4", saved && "fill-current")} aria-hidden="true" />
                            </button>
                        </div>

                        <AnimatePresence initial={false}>
                            {commentsOpen && commentsAllowed && (
                                <motion.div id={`feed-comments-${entry.id}`} className="overflow-hidden"
                                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: DUR.enter, ease: EASE_OUT }}>
                                    <CommentsSection scope={commentScope} base={entry.comments} heading="Join the conversation" compact />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Button to={`/journal/${journey.id}/entry/${entry.id}`} state={{ backTo: pathname + hash }} iconRight={ArrowUpRight} className="mt-8">
                        View full entry
                    </Button>
                </ReadingSurface>

                <EntryMarginalia entry={entry} journey={journey} linkState={{ backTo: pathname + hash }} />
            </div>
        </article>
    );
}

export default FeedArticle;
