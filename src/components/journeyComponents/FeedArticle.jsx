import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Bookmark, ChevronDown, Heart, MessageCircle, Share2 } from "lucide-react";
import CommentsSection from "./CommentsSection";
import MarkdownBody from "./MarkdownBody";
import { author } from "./JourneyData";
import { typeMeta, visibilityMeta, fmtDateTime } from "./journeyMeta";
import useComments from "../../hooks/useComments";

// One full entry inside the Feed carousel
const FeedArticle = ({ journey, entry }) => {
    const { pathname, hash } = useLocation(); // so the journey / entry pages link back to the Feed
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);
    const [commentsOpen, setCommentsOpen] = useState(false);

    const commentScope = `entry:${journey.slug}:${entry.id}`;
    const { total: commentCount } = useComments(commentScope, entry.comments);
    const commentsAllowed = entry.commentsAllowed !== false && journey.commentsAllowed !== false;

    const { date, time } = fmtDateTime(entry.date, "long", "UTC");
    const VisibilityIcon = visibilityMeta[entry.visibility].Icon;
    const by = journey.owner ?? author;

    return (
        <article className="mx-auto w-full max-w-6xl">
            <nav className="mb-10 flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                <Link to="/journal" className="hover:text-[#18181b] transition-colors">Journal</Link>
                <span aria-hidden="true">/</span>
                <Link to={`/journal/${journey.slug}`} state={{ backTo: pathname + hash }} className="max-w-[40ch] truncate hover:text-orange-600 transition-colors">{journey.title}</Link>
            </nav>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,68ch)_220px] lg:justify-center">
                <div className="min-w-0 max-w-[68ch] w-full">
                    <header className="mb-12">
                        <div className="mb-6 flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm text-[#f4f3f0] px-2 py-1" style={{ backgroundColor: typeMeta[entry.type]?.bg2 ?? "#18181b" }}>{entry.type}</span>
                            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-200 border border-zinc-400 px-2 py-1 text-zinc-500 inline-flex items-center gap-1.5">
                                <VisibilityIcon className="size-3" />{visibilityMeta[entry.visibility].label}
                            </span>
                        </div>
                        <h2 className="text-balance text-3xl font-medium tracking-tight leading-[1.1] sm:text-5xl">{entry.title}</h2>
                        <span className="mt-3 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{date} · {time}</span>
                        <p className="mt-5 text-pretty text-lg leading-snug text-[#71717a]">{entry.preview}</p>
                        <div className="mt-8 flex items-center gap-3 border-t border-black/8 pt-6">
                            <div className="grid size-9 place-items-center rounded-full bg-[#efeeea] border border-black/8">
                                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">{by.initials}</span>
                            </div>
                            <div>
                                <div className="text-sm font-medium">{by.fullName}</div>
                                <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{entry.readingTime} min read</div>
                            </div>
                        </div>
                    </header>

                    {(entry.cover || journey.cover) && (
                        <div className="mb-12 aspect-video overflow-hidden rounded-lg border border-black/8 bg-[#efeeea]">
                            <img src={entry.cover ?? journey.cover} alt={`${entry.title} cover`} draggable={false} className="size-full object-cover" />
                        </div>
                    )}

                    <MarkdownBody>{entry.body}</MarkdownBody>

                    {entry.tags.length > 0 && (
                        <div className="mt-10 flex flex-wrap gap-1.5">
                            {entry.tags.map((tag) => <span key={tag} className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-100 px-2 py-1 text-[#18181b]/70">{tag}</span>)}
                        </div>
                    )}

                    {/* Like, Comments, Share, Bookmark */}
                    <div className="mt-12 border-y border-black/8 py-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <button type="button" onClick={() => setLiked((v) => !v)} aria-pressed={liked}
                                className={`inline-flex min-h-10 items-center gap-2 rounded-sm px-3 text-sm transition-colors hover:bg-zinc-300/50 ${liked ? "text-[#ff5c35]" : "text-[#71717a] hover:text-[#18181b]"}`}>
                                <Heart className="size-4" fill={liked ? "currentColor" : "none"} /> <span className="font-mono tabular-nums">{entry.likes + (liked ? 1 : 0)}</span>
                            </button>
                            {commentsAllowed && (
                                <button type="button" onClick={() => setCommentsOpen((o) => !o)} aria-expanded={commentsOpen} aria-controls={`feed-comments-${entry.id}`}
                                    className="inline-flex min-h-10 items-center gap-2 rounded-sm px-3 text-sm text-[#71717a] transition-colors hover:bg-zinc-300/50 hover:text-[#18181b]">
                                    <MessageCircle className="size-4" /> <span className="font-mono tabular-nums">{commentCount}</span> <span className="hidden sm:inline">Comments</span>
                                    <ChevronDown className={`size-3 transition-transform ${commentsOpen ? "rotate-180" : ""}`} />
                                </button>
                            )}
                            <button type="button" aria-label="Share entry" className="grid size-10 place-items-center rounded-sm text-[#71717a] transition-colors hover:bg-zinc-300/50 hover:text-[#18181b]">
                                <Share2 className="size-4" />
                            </button>
                            <button type="button" onClick={() => setSaved((v) => !v)} aria-label={saved ? "Remove bookmark" : "Bookmark entry"} aria-pressed={saved}
                                className={`ml-auto grid size-10 place-items-center rounded-sm transition-colors hover:bg-zinc-300/50 ${saved ? "text-[#007aff]" : "text-[#71717a] hover:text-[#18181b]"}`}>
                                <Bookmark className="size-4" fill={saved ? "currentColor" : "none"} />
                            </button>
                        </div>

                        <AnimatePresence initial={false}>
                            {commentsOpen && commentsAllowed && (
                                <motion.div id={`feed-comments-${entry.id}`} className="overflow-hidden"
                                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                                    <CommentsSection scope={commentScope} base={entry.comments} heading="Join the conversation" compact />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link to={`/journal/${journey.slug}/entry/${entry.id}`} state={{ backTo: pathname + hash }}
                        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#18181b] px-4 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">
                        View full entry <ArrowUpRight className="size-4" />
                    </Link>
                </div>

                {/* Marginalia */}
                <aside className="hidden lg:block">
                    <div className="sticky top-24 space-y-6">
                        <div>
                            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Mood</div>
                            <div className="text-sm font-medium">{entry.mood}</div>
                        </div>
                        {entry.tags.length > 0 && (
                            <div>
                                <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Tags</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {entry.tags.map((tag) => <span key={tag} className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm bg-zinc-100 px-2 py-1 text-[#18181b]/70">{tag}</span>)}
                                </div>
                            </div>
                        )}
                        <div className="border-t border-black/8 pt-6">
                            <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">From journey</div>
                            <Link to={`/journal/${journey.slug}`} state={{ backTo: pathname + hash }} className="group block">
                                <div className="mb-3 aspect-video overflow-hidden rounded-md border border-black/8 bg-[#efeeea]">
                                    <img src={journey.cover} alt={`${journey.title} cover`} className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                                </div>
                                <div className="text-sm font-medium transition-colors group-hover:text-[#ff5c35]">{journey.title}</div>
                                <div className="mt-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{journey.entryCount} entries</div>
                            </Link>
                        </div>
                    </div>
                </aside>
            </div>
        </article>
    );
}

export default FeedArticle;
