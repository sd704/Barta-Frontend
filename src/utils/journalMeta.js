import { Circle, Trophy, Lightbulb, Compass, AlertTriangle, Rocket, Globe, Users, Lock, BadgeDollarSign, UserCheck } from "lucide-react";

export const typeMeta = {
    journal: { label: "Journal", Icon: Circle, color: "text-muted", bg: "bg-muted/15", solid: "bg-muted" },
    milestone: { label: "Milestone", Icon: Trophy, color: "text-accent", bg: "bg-accent/10", solid: "bg-accent" },
    lesson: { label: "Lesson", Icon: Lightbulb, color: "text-warning", bg: "bg-warning/10", solid: "bg-warning" },
    decision: { label: "Decision", Icon: Compass, color: "text-info", bg: "bg-info/10", solid: "bg-info" },
    failure: { label: "Failure", Icon: AlertTriangle, color: "text-danger", bg: "bg-danger/10", solid: "bg-danger" },
    launch: { label: "Launch", Icon: Rocket, color: "text-online", bg: "bg-online/10", solid: "bg-online" },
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

// Category select value meaning "type your own"
export const CUSTOM_CATEGORY = "custom";

// Where the "back" link of a journey / entry page goes.
// state.backTo is set by the page the user came from (Journal, Library, Feed). Without it (e.g. a pasted URL)
// other people's journeys go back to the Library and the user's own to the Journal.
export const backLinkFor = (state, journey) => {
    const to = state?.backTo ?? (journey.owner ? "/library" : "/journal");
    const label = to.startsWith("/library") ? "Library" : to.startsWith("/feed") ? "Feed" : to.startsWith("/notification") ? "Notifications" : "Journal";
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
