import cn from "../../utils/cn"
import { panelEnter } from "../../utils/animations"
import RaisedPanel from "./RaisedPanel"
import InsetIconCircle from "./InsetIconCircle"
import CardStatusDots from "./CardStatusDots"

// The small raised status card (logout, not found, confirmations, delete dialogs). Works on a page or as a Modal body.
// children are the pill actions, stacked
const StatusPanel = ({ icon, title, message, titleAs: Title = "h1", className, children, ...motionProps }) => {
    return (
        <RaisedPanel className={cn("w-full max-w-sm text-center xshort:p-6", className)} {...panelEnter} {...motionProps}>
            {icon && <InsetIconCircle>{icon}</InsetIconCircle>}
            <Title className="mb-2 font-mono text-xl uppercase tracking-widest text-ink wrap-break-word">{title}</Title>
            {message && <div className="font-mono text-xs leading-relaxed tracking-wide text-muted wrap-break-word">{message}</div>}
            {children && <div className="mt-8 flex flex-col gap-3 xshort:mt-5">{children}</div>}
            <CardStatusDots />
        </RaisedPanel>
    )
}

export default StatusPanel
