// Request bodies for the journal and entry edit forms: only the fields that changed are sent

const changed = (a, b) => JSON.stringify(a) !== JSON.stringify(b);

// The API turns comments off on anything private, and rejects a private journal or entry with comments on
export const commentsFor = (visibility, comments) => visibility !== "private" && comments;

// form: { title, description, category, status, visibility, cover, commentsAllowed, progress, chapters }
// chapters: the edited list in order, new ones marked isNew.
// Returns { body, removed }: removed is the chapters to delete first, each one with its entries.
export const journalPatch = (journey, form) => {
    if (!form.title.trim()) throw new Error("A title is required.");
    if (!form.description.trim()) throw new Error("A description is required.");
    if (!form.category.trim()) throw new Error("A category is required.");

    const next = {
        title: form.title.trim(),
        about: form.description.trim(),
        category: form.category.trim(),
        status: form.status,
        visibility: form.visibility,
        commentsAllowed: commentsFor(form.visibility, form.commentsAllowed),
        progress: form.progress,
    };
    const before = {
        title: journey.title,
        about: journey.description,
        category: journey.category,
        status: journey.status,
        visibility: journey.visibility,
        commentsAllowed: journey.commentsAllowed,
        progress: journey.progress,
    };
    const body = Object.fromEntries(Object.entries(next).filter(([key, value]) => changed(value, before[key])));

    // Seeded covers are plain URLs the API would reject, so an untouched cover is never sent back
    if (form.cover !== journey.cover) body.cover = form.cover;

    const kept = form.chapters.filter((c) => !c.isNew).map((c) => c.id);
    const removed = journey.chapters.filter((c) => !kept.includes(c.id));

    // The API wants every remaining chapter, in order: { cid, title } for existing ones, { title } for new ones
    const chapters = form.chapters.map((c) => c.isNew ? { title: c.title.trim() } : { cid: c.id, title: c.title.trim() });
    const original = journey.chapters.filter((c) => kept.includes(c.id)).map((c) => ({ cid: c.id, title: c.title }));
    if (chapters.length && changed(chapters, original)) body.chapters = chapters;

    return { body, removed };
};

// form: { title, preview, body, type, mood, tags, visibility, cover, chapterId, commentsAllowed }
export const entryPatch = (entry, form) => {
    if (!form.title.trim()) throw new Error("A title is required.");
    if (!form.preview.trim()) throw new Error("A short preview is required.");

    const next = {
        title: form.title.trim(),
        preview: form.preview.trim(),
        body: form.body,
        type: form.type,
        mood: form.mood ?? "",
        tags: form.tags,
        visibility: form.visibility,
        chapterId: form.chapterId,
        commentsAllowed: commentsFor(form.visibility, form.commentsAllowed),
    };
    const body = Object.fromEntries(Object.entries(next).filter(([key, value]) => changed(value, entry[key])));
    if (form.cover !== entry.cover) body.cover = form.cover;
    return body;
};

// Turns a vertical mouse wheel into horizontal scroll for the chapter bar, clamped at both ends
// mode: WheelEvent.deltaMode -> 0 pixels, 1 lines, 2 pages
export const chapterWheelOffset = (left, width, viewport, deltaX, deltaY, mode) => {
    const delta = (Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY) * (mode === 1 ? 16 : mode === 2 ? viewport : 1);
    return Math.max(0, Math.min(Math.max(0, width - viewport), left + delta));
};
