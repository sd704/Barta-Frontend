import { GRID_BG_STYLE } from "../../utils/neuStyles"

// zinc-200 surface with the faint graph-paper grid; className sets size and layout
const GridBackground = ({ className = "h-screen w-screen", children }) => {
    return <div className={`bg-zinc-200 ${className}`} style={GRID_BG_STYLE}>{children}</div>
}

export default GridBackground
