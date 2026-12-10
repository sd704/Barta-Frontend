import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";
import Field from "../components/journeyComponents/form/Field";
import Segmented from "../components/journeyComponents/form/Segmented";
import CoverField from "../components/journeyComponents/form/CoverField";
import CommentsField from "../components/journeyComponents/form/CommentsField";
import TagsField from "../components/journeyComponents/form/TagsField";
import ProgressField from "../components/journeyComponents/form/ProgressField";
import MarkdownEditor from "../components/journeyComponents/form/MarkdownEditor";
import JourneyNotFound from "../components/journeyComponents/JourneyNotFound";
import { journeyBySlug } from "../components/journeyComponents/JourneyData";
import { fieldCls, MOODS, ENTRY_TYPES } from "../components/journeyComponents/journeyMeta";
import useEditedJourney from "../hooks/useEditedJourney";

const VISIBILITY = [
    { value: "public", label: "Public" },
    { value: "friends", label: "Friends only" },
    { value: "private", label: "Private" },
    { value: "subscribed", label: "Subscribers" },
    { value: "selected", label: "Approved only" },
];

const cardCls = "rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)]";
const fadeUp = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } };

const NewEntry = () => {
    const { jid } = useParams();
    const base = journeyBySlug(jid);
    const deleted = useSelector(s => Boolean(s.journal.deleted[jid]));
    if (!base || deleted) return <JourneyNotFound />;
    return <NewEntryForm key={base.slug} base={base} />;
}

// Design demo: the form validates and confirms, nothing is saved yet
const NewEntryForm = ({ base }) => {
    const journey = useEditedJourney(base);
    const hasChapters = journey.chapters.length > 0;

    const [mode, setMode] = useState(hasChapters ? "existing" : "new");
    const [chapter, setChapter] = useState(journey.chapters.at(-1)?.id ?? "");
    const [newChapter, setNewChapter] = useState("");
    const [title, setTitle] = useState("");
    const [type, setType] = useState("journal");
    const [body, setBody] = useState("");
    const [preview, setPreview] = useState("");
    const [cover, setCover] = useState(null);
    const [comments, setComments] = useState(true);
    const [mood, setMood] = useState("Focused");
    const [tags, setTags] = useState([]);
    const [visibility, setVisibility] = useState(journey.visibility);
    const [progress, setProgress] = useState(journey.progress);
    const [done, setDone] = useState(false);

    const nextNum = String(journey.chapters.length + 1).padStart(2, "0");

    return (
        <div className="h-screen w-screen overflow-y-scroll">
            <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
                <Link to={`/journal/${journey.slug}`} className="mb-6 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] hover:text-[#18181b] transition-colors">
                    <ArrowLeft className="size-3" /> {journey.title}
                </Link>
                <h1 className="mb-8 text-3xl font-medium tracking-tight">Write an entry</h1>

                {done ? (
                    <motion.div className={`${cardCls} p-8 text-center`} {...fadeUp}>
                        <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-[#18181b] text-[#f4f3f0]"><Check className="size-5" /></div>
                        <h2 className="text-xl font-medium">Entry logged</h2>
                        <p className="mt-2 text-sm text-[#71717a]">Design demo — entries aren't saved yet.</p>
                        <Link to={`/journal/${journey.slug}`} className="mt-6 inline-block rounded-sm bg-[#18181b] px-4 py-2 text-sm text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Back to journey</Link>
                    </motion.div>
                ) : (
                    <motion.form {...fadeUp} className={`${cardCls} space-y-6 p-6 sm:p-8`}
                        onSubmit={(e) => { e.preventDefault(); if (title.trim() && (mode === "existing" || newChapter.trim())) setDone(true); }}>
                        <Field label="Title">
                            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What happened?" className={fieldCls} />
                        </Field>

                        {/* Existing chapter or a new one */}
                        <div>
                            <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Chapter</span>
                            {hasChapters && (
                                <div className="mb-3">
                                    <Segmented value={mode} onChange={setMode} options={[{ value: "existing", label: "Existing chapter" }, { value: "new", label: "+ New chapter" }]} />
                                </div>
                            )}
                            {mode === "existing" ? (
                                <select value={chapter} onChange={(e) => setChapter(e.target.value)} className={fieldCls}>
                                    {journey.chapters.map((c) => <option key={c.id} value={c.id}>Chapter {c.number} · {c.title}</option>)}
                                </select>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <span className="shrink-0 rounded-sm bg-zinc-200 px-2 py-2.5 border border-zinc-300 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">CH.{nextNum}</span>
                                    <input required value={newChapter} onChange={(e) => setNewChapter(e.target.value)}
                                        placeholder={hasChapters ? "New chapter title" : "No chapters yet — name your first one"} className={fieldCls} />
                                </div>
                            )}
                        </div>

                        <Field label="Preview (shown on timeline cards)">
                            <textarea value={preview} onChange={(e) => setPreview(e.target.value)} rows={2} maxLength={240} placeholder="A one or two line teaser…" className={`${fieldCls} resize-none`} />
                        </Field>

                        <CoverField value={cover} onChange={setCover} />

                        <div className="grid gap-6 sm:grid-cols-2">
                            <Field label="Mood">
                                <select value={mood} onChange={(e) => setMood(e.target.value)} className={fieldCls}>
                                    {MOODS.map((m) => <option key={m}>{m}</option>)}
                                </select>
                            </Field>
                            <Field label="Entry type">
                                <select value={type} onChange={(e) => setType(e.target.value)} className={`${fieldCls} capitalize`}>
                                    {ENTRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </Field>
                        </div>

                        <TagsField tags={tags} onChange={setTags} />

                        <div className="flex flex-wrap gap-6">
                            <div>
                                <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Visibility</span>
                                <Segmented value={visibility} onChange={setVisibility} options={VISIBILITY} />
                            </div>
                            <CommentsField value={comments} onChange={setComments} />
                        </div>

                        <div>
                            <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Body</span>
                            <MarkdownEditor value={body} onChange={setBody} />
                        </div>

                        <ProgressField value={progress} onChange={setProgress} />

                        <div className="flex justify-end gap-3 border-t border-black/8 pt-6">
                            <Link to={`/journal/${journey.slug}`} className="rounded-sm px-4 py-2 text-sm text-[#71717a] hover:text-[#18181b] transition-colors">Cancel</Link>
                            <button type="submit" className="rounded-sm bg-[#18181b] px-4 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Publish entry</button>
                        </div>
                    </motion.form>
                )}
            </main>
        </div>
    );
}

export default NewEntry;
