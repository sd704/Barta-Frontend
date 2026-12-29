// relation: "owner" | "open" | "subscribed" | "not-subscribed" | "approved" | "pending" | "not-selected"
// subscribed: the demo checkout, used only by mock journeys (Feed) until the subscribe call is wired
export const relationFor = (journey, subscribed) => {
    if (!journey.owner) return "owner";
    // API journeys: the view the API sent decides access. Mock journeys have no view.
    const isFull = journey.view === "full";
    if (journey.visibility === "subscribed") return isFull || (!journey.view && subscribed) ? "subscribed" : "not-subscribed";
    if (journey.visibility === "selected") return isFull ? "approved" : journey.followStatus === "pending" ? "pending" : "not-selected";
    return "open";
};

// access: "full" | "titles" (paid, chapter outlines + first 3 titles) | "hidden" (approval only)
export const accessFor = (relation) => {
    if (relation === "not-subscribed") return "titles";
    if (relation === "pending" || relation === "not-selected") return "hidden";
    return "full";
};
