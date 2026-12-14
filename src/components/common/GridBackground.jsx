import cn from "../../utils/cn"

// zinc-200 surface with the faint graph-paper grid; className sets size and layout
const GridBackground = ({ className = "h-dvh w-full", children }) => {
    return <div className={cn("canvas-grid", className)}>{children}</div>
}

export default GridBackground
