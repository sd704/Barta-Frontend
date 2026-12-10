import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";
import Field from "../components/journeyComponents/form/Field";
import CoverField from "../components/journeyComponents/form/CoverField";
import CommentsField from "../components/journeyComponents/form/CommentsField";
import ChaptersField from "../components/journeyComponents/form/ChaptersField";
import Toggle from "../components/journeyComponents/Toggle";
import { fieldCls, CATEGORIES, VISIBILITY_OPTIONS } from "../components/journeyComponents/journeyMeta";

const cardCls = "rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)]";
const fadeUp = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } };

// Design demo: the form validates and confirms, nothing is saved yet
const NewJourney = () => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [custom, setCustom] = useState("");
    const [visibility, setVisibility] = useState("public");
    const [tags, setTags] = useState("");
    const [cover, setCover] = useState(null);
    const [comments, setComments] = useState(true);
    const [useChapters, setUseChapters] = useState(false);
    const [chapters, setChapters] = useState([""]);
    const [done, setDone] = useState(false);

    return (
        <div className="h-screen w-screen overflow-y-scroll">
            <main className="mx-auto max-w-2xl px-5 py-12 sm:py-16">
                <Link to="/journal" className="mb-6 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] hover:text-[#18181b] transition-colors">
                    <ArrowLeft className="size-3" /> Journal
                </Link>
                <h1 className="mb-8 text-3xl font-medium tracking-tight">Begin a journey</h1>

                {done ? (
                    <motion.div className={`${cardCls} p-8 text-center`} {...fadeUp}>
                        <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-[#18181b] text-[#f4f3f0]"><Check className="size-5" /></div>
                        <h2 className="text-xl font-medium">“{title}” is ready</h2>
                        <p className="mt-2 text-sm text-[#71717a]">This is a design demo, so it isn't saved yet.</p>
                        <Link to="/journal" className="mt-6 inline-block rounded-sm bg-[#18181b] px-4 py-2 text-sm text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Back to Journal</Link>
                    </motion.div>
                ) : (
                    <motion.form {...fadeUp} onSubmit={(e) => { e.preventDefault(); if (title.trim()) setDone(true); }} className={`${cardCls} space-y-6 p-6 sm:p-8`}>
                        <CoverField value={cover} onChange={setCover} />
                        <Field label="Title">
                            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Building a music platform" className={fieldCls} />
                        </Field>
                        <Field label="Description">
                            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} placeholder="What are you working toward?" className={`${fieldCls} resize-none`} />
                        </Field>

                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Field label="Category">
                                    <select value={category} onChange={(e) => setCategory(e.target.value)} className={fieldCls}>
                                        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                                        <option value="__custom">+ Custom category…</option>
                                    </select>
                                </Field>
                                {category === "__custom" && (
                                    <input required autoFocus value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Your category" aria-label="Custom category" className={fieldCls} />
                                )}
                            </div>
                            <Field label="Visibility">
                                <select value={visibility} onChange={(e) => setVisibility(e.target.value)} className={fieldCls}>
                                    {VISIBILITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                                </select>
                            </Field>
                        </div>

                        <Field label="Tags (comma separated)">
                            <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="audio, design" className={fieldCls} />
                        </Field>

                        <CommentsField value={comments} onChange={setComments} />

                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <Toggle checked={useChapters} onChange={setUseChapters} label="Organise into chapters" />
                                <button type="button" onClick={() => setUseChapters((v) => !v)} className="text-sm font-medium">Organise into chapters</button>
                            </div>
                            {useChapters && <ChaptersField chapters={chapters} onChange={setChapters} />}
                        </div>

                        <div className="flex justify-end gap-3 border-t border-black/8 pt-6">
                            <Link to="/journal" className="rounded-sm px-4 py-2 text-sm text-[#71717a] hover:text-[#18181b] transition-colors">Cancel</Link>
                            <button type="submit" className="rounded-sm bg-[#18181b] px-4 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Create Journey</button>
                        </div>
                    </motion.form>
                )}
            </main>
        </div>
    );
}

export default NewJourney;
