// relation: "owner" | "open" | "subscribed" | "not-subscribed" | "approved" | "pending" | "not-selected"
// state: { subscribed, pending, approved } booleans for this journey
export const relationFor = (journey, { subscribed, pending, approved }) => {
    if (!journey.owner) return "owner";
    if (journey.visibility === "subscribed") return subscribed ? "subscribed" : "not-subscribed";
    if (journey.visibility === "selected") return approved ? "approved" : pending ? "pending" : "not-selected";
    return "open";
};

// access: "full" | "titles" (paid, chapter outlines + first 3 titles) | "hidden" (approval only)
export const accessFor = (relation) => {
    if (relation === "not-subscribed") return "titles";
    if (relation === "pending" || relation === "not-selected") return "hidden";
    return "full";
};
