// relation: "owner" | "open" | "subscribed" | "not-subscribed" | "approved" | "pending" | "not-selected"
// state: { subscribed, pending } booleans for this journey, kept locally until the follow and subscribe calls are wired
export const relationFor = (journey, { subscribed, pending }) => {
    if (!journey.owner) return "owner";
    // API journeys: the view the API sent decides access
    if (journey.view) {
        if (journey.visibility === "subscribed") return journey.view === "full" ? "subscribed" : "not-subscribed";
        if (journey.visibility === "selected") return journey.view === "full" ? "approved" : pending ? "pending" : "not-selected";
        return "open";
    }
    if (journey.visibility === "subscribed") return subscribed ? "subscribed" : "not-subscribed";
    if (journey.visibility === "selected") return pending ? "pending" : "not-selected";
    return "open";
};

// access: "full" | "titles" (paid, chapter outlines + first 3 titles) | "hidden" (approval only)
export const accessFor = (relation) => {
    if (relation === "not-subscribed") return "titles";
    if (relation === "pending" || relation === "not-selected") return "hidden";
    return "full";
};
