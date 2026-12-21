// Demo data for the "Recent mentions" sidebar card, until mentions exist in the API (item 10)

const p = (fullName, handle, seed) => ({ fullName, handle, avatar: `https://i.pravatar.cc/120?u=${seed}`, });

const theo = p("Theo Marchetti", "theo", "theo-m");
const ines = p("Inès Caron", "ines", "ines-c");

export const sidebarData = {
    recentMentions: [{ from: ines, where: "Theo's journey" }, { from: theo, where: "Walking the Camino, slowly" }],
};
