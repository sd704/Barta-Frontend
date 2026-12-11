import { Circle, Trophy, Lightbulb, Compass, AlertTriangle, Rocket, Globe, Users, Lock, BadgeDollarSign, UserCheck } from "lucide-react";

export const typeMeta = {
    journal: { label: "Journal", Icon: Circle, color: "text-[#71717a]", bg: "bg-[#71717a]/15", bg2: "#71717a" },
    milestone: { label: "Milestone", Icon: Trophy, color: "text-[#ff5c35]", bg: "bg-[#ff5c35]/10", bg2: "#ff5c35" },
    lesson: { label: "Lesson", Icon: Lightbulb, color: "text-[#f5a524]", bg: "bg-[#f5a524]/10", bg2: "#f5a524" },
    decision: { label: "Decision", Icon: Compass, color: "text-[#007aff]", bg: "bg-[#007aff]/10", bg2: "#007aff" },
    failure: { label: "Failure", Icon: AlertTriangle, color: "text-[#ef4444]", bg: "bg-[#ef4444]/10", bg2: "#ef4444" },
    launch: { label: "Launch", Icon: Rocket, color: "text-[#32d74b]", bg: "bg-[#32d74b]/10", bg2: "#32d74b" },
};

export const visibilityMeta = {
    public: { Icon: Globe, label: "Public" },
    friends: { Icon: Users, label: "Friends" },
    private: { Icon: Lock, label: "Private" },
    subscribed: { Icon: BadgeDollarSign, label: "Subscribers" },
    selected: { Icon: UserCheck, label: "Approved only" },
};

export const VISIBILITY_OPTIONS = [
    { value: "public", label: "Public" },
    { value: "friends", label: "Friends only" },
    { value: "private", label: "Private" },
    { value: "selected", label: "Selected — approve followers" },
    { value: "subscribed", label: "Subscribed — $5 one-time" },
];

export const STATUS_FILTERS = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Completed", value: "completed" },
    { label: "Paused", value: "paused" },
    { label: "Archived", value: "archived" },
];

export const STATUSES = ["active", "completed", "paused", "archived"];
export const ENTRY_TYPES = ["journal", "milestone", "lesson", "decision", "failure", "launch"];
export const CATEGORIES = ["Product", "Startup", "Learning", "Language", "Engineering", "Health", "Craft", "Writing", "Hardware", "Mechanical"];
export const MOODS = ["Focused", "Elated", "Calm", "Curious", "Tired", "Frustrated", "Proud", "Decisive", "Humbled", "Reflective"];

// Shared input style for every journal form
export const fieldCls = "w-full rounded-sm bg-zinc-100 px-3 py-2 text-sm border border-zinc-300 hover:border-zinc-500 focus:border-zinc-500 focus:outline-none transition-colors";

// Shared card style for journal forms and confirmations
export const cardCls = "rounded-lg bg-zinc-100 border border-black/8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)]";

// Category select value meaning "type your own"
export const CUSTOM_CATEGORY = "custom";

// Where the "back" link of a journey / entry page goes.
// state.backTo is set by the page the user came from (Journal, Library, Feed). Without it (e.g. a pasted URL)
// other people's journeys go back to the Library and the user's own to the Journal.
export const backLinkFor = (state, journey) => {
    const to = state?.backTo ?? (journey.owner ? "/library" : "/journal");
    const label = to.startsWith("/library") ? "Library" : to.startsWith("/feed") ? "Feed" : "Journal";
    return { to, label };
};

export const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

export const fmtDateTime = (iso, month = "short", timeZone) => {
    const d = new Date(iso);
    return {
        date: d.toLocaleDateString("en-US", { month, day: "numeric", year: "numeric", timeZone }),
        time: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone }),
    };
};
