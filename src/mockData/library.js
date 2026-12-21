import { communityJourneys } from "./journals";

// Demo collection of the signed-in user
const followedIds = new Set(["indie-synth", "japanese-n3", "marathon-sub4", "first-saas"]);
export const followedJourneys = communityJourneys
    .filter((journey) => followedIds.has(journey.id))
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated));

// Newest entries from followed journeys, one card at a time in the Feed
export const feedEntries = followedJourneys
    .flatMap((journey) => journey.entries.map((entry) => ({ journey, entry })))
    .sort((a, b) => b.entry.date.localeCompare(a.entry.date));

const followedTags = new Set(followedJourneys.flatMap((j) => j.entries.flatMap((e) => e.tags)).map((t) => t.toLowerCase()));

// reason: "Followed by friends" | "Similar tags" | "Public"
export const discoverJourneys = communityJourneys
    .filter((j) => !followedIds.has(j.id))
    .map((journey) => {
        const shared = (journey.tags ?? []).filter((t) => followedTags.has(t.toLowerCase()));
        const reason = journey.followedBy?.length ? "Followed by friends" : shared.length ? "Similar tags" : "Public";
        return { journey, reason, shared };
    })
    .filter(({ journey, reason }) => reason !== "Public" || journey.visibility !== "private");
