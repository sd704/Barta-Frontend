import { communityJourneys } from "./JourneyData";

// Demo collection of the signed-in user
const followedSlugs = new Set(["indie-synth", "japanese-n3", "marathon-sub4", "first-saas"]);
const bookmarkedIds = new Set(["s-02", "s-03", "j-01", "r2-02", "r2-03", "sa-02"]);

export const followedJourneys = communityJourneys
    .filter((journey) => followedSlugs.has(journey.slug))
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated));

export const bookmarkedEntries = communityJourneys
    .flatMap((journey) => journey.entries.filter((entry) => bookmarkedIds.has(entry.id)).map((entry) => ({ journey, entry })))
    .sort((a, b) => b.entry.date.localeCompare(a.entry.date));

// Newest entries from followed journeys, one card at a time in the Feed
export const feedEntries = followedJourneys
    .flatMap((journey) => journey.entries.map((entry) => ({ journey, entry })))
    .sort((a, b) => b.entry.date.localeCompare(a.entry.date));

const followedTags = new Set(followedJourneys.flatMap((j) => j.entries.flatMap((e) => e.tags)).map((t) => t.toLowerCase()));

// reason: "Followed by friends" | "Similar tags" | "Public"
export const discoverJourneys = communityJourneys
    .filter((j) => !followedSlugs.has(j.slug))
    .map((journey) => {
        const shared = (journey.tags ?? []).filter((t) => followedTags.has(t.toLowerCase()));
        const reason = journey.followedBy?.length ? "Followed by friends" : shared.length ? "Similar tags" : "Public";
        return { journey, reason, shared };
    })
    .filter(({ journey, reason }) => reason !== "Public" || journey.visibility !== "private");
