import RaisedCard from "./RaisedCard"
import InsetIconCircle from "./InsetIconCircle"
import CardStatusDots from "./CardStatusDots"
import FloatingOrbs from "./FloatingOrbs"

// Centered card with an icon, title, message and actions (children) over drifting orbs
const StatusScreen = ({ icon, title, message, children }) => {
    return (
        <div className="size-full flex items-center justify-center">
            <RaisedCard className="w-full max-w-sm px-8 py-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <InsetIconCircle>{icon}</InsetIconCircle>
                <h1 className="mb-2 text-center text-xl uppercase font-mono tracking-widest text-zinc-900 ">{title}</h1>
                <p className="mb-8 text-center text-xs leading-relaxed tracking-wide font-mono text-zinc-500">{message}</p>
                {children}
                <CardStatusDots />
            </RaisedCard>

            <FloatingOrbs />
        </div>
    )
}

export default StatusScreen
