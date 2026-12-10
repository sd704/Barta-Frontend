// Pure functions: they return a new journey and never mutate the seed data

const readingTimeFor = (body) => Math.max(1, Math.ceil(body.split(/\s+/).filter(Boolean).length / 200));

// changes: { title, description, category, status, visibility, cover, tags, progress, commentsAllowed, chapters }
export const applyJournalChanges = (journey, changes) => {
    if (journey.owner) throw new Error("Only the journal author can edit this journal.");
    if (!changes.title.trim()) throw new Error("A title is required.");

    // Removing every chapter keeps the entries in a fallback chapter
    const chapters = changes.chapters.length
        ? changes.chapters
        : [{ id: `${journey.slug}-unfiled`, number: "01", title: "Entries", entries: [] }];

    // Entries of a removed chapter move to the first remaining chapter
    const entries = journey.entries.map((entry) => ({
        ...entry,
        chapterId: chapters.some((c) => c.id === entry.chapterId) ? entry.chapterId : chapters[0].id,
    }));

    return {
        ...journey,
        ...changes,
        title: changes.title.trim(),
        entries,
        chapters: chapters.map((c, i) => ({
            ...c,
            number: String(i + 1).padStart(2, "0"),
            entries: entries.filter((e) => e.chapterId === c.id).map((e) => e.id),
        })),
    };
};

// changes: { title, preview, body, type, mood, tags, visibility, cover, chapterId, commentsAllowed }
export const applyEntryChanges = (journey, entryId, changes, progress) => {
    if (journey.owner) throw new Error("Only the journal author can edit its entries.");
    if (!changes.title.trim()) throw new Error("A title is required.");
    if (!journey.entries.some((e) => e.id === entryId)) throw new Error("Entry not found.");
    if (!journey.chapters.some((c) => c.id === changes.chapterId)) throw new Error("Choose a chapter.");

    const previous = journey.entries.find((e) => e.id === entryId);
    const entries = journey.entries.map((e) => e.id === entryId
        ? { ...e, ...changes, title: changes.title.trim(), readingTime: readingTimeFor(changes.body) }
        : e);
    const milestoneDelta = Number(changes.type === "milestone") - Number(previous?.type === "milestone");

    return {
        ...journey,
        milestoneCount: journey.milestoneCount + milestoneDelta,
        progress: Math.min(100, Math.max(0, progress)),
        entries,
        chapters: journey.chapters.map((c) => ({ ...c, entries: entries.filter((e) => e.chapterId === c.id).map((e) => e.id) })),
    };
};

// Removes one entry. entryCount is a headline number that can exceed the sample entries, so it is decremented, not recounted
export const removeEntry = (journey, entryId) => {
    if (journey.owner) throw new Error("Only the journal author can delete its entries.");
    const target = journey.entries.find((e) => e.id === entryId);
    if (!target) throw new Error("Entry not found.");

    const entries = journey.entries.filter((e) => e.id !== entryId);
    return {
        ...journey,
        entryCount: Math.max(0, journey.entryCount - 1),
        milestoneCount: Math.max(0, journey.milestoneCount - Number(target.type === "milestone")),
        entries,
        chapters: journey.chapters.map((c) => ({ ...c, entries: c.entries.filter((id) => id !== entryId) })),
    };
};

// Turns a vertical mouse wheel into horizontal scroll for the chapter bar, clamped at both ends
// mode: WheelEvent.deltaMode -> 0 pixels, 1 lines, 2 pages
export const chapterWheelOffset = (left, width, viewport, deltaX, deltaY, mode) => {
    const delta = (Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY) * (mode === 1 ? 16 : mode === 2 ? viewport : 1);
    return Math.max(0, Math.min(Math.max(0, width - viewport), left + delta));
};
