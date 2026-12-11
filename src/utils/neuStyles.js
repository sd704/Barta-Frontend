// Shared styles of the neumorphic (aluminium) screens: auth, chat, people, profile

// Control inside an InputFrame; accent lightens it while editing
export const neuInputCls = (accent) =>
    `w-full box-border px-4 py-3 mt-2 font-mono text-sm ${accent ? "bg-zinc-100" : "bg-zinc-200"} border-none outline-none text-zinc-900 placeholder:text-zinc-400 rounded-xl`;

// Faint 20px graph-paper grid behind the app shell, loading screen and auth page
export const GRID_BG_STYLE = {
    backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
    backgroundSize: "20px 20px",
};
