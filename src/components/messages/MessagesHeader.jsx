import { Settings, Menu } from "lucide-react"
import cn from "../../utils/cn"
import IconButton from "../common/IconButton"

// Menu and settings do nothing yet; flip this to bring them back
const SHOW_HEADER_ACTIONS = false

// Menu button, "MESSAGES" title, settings button
const MessagesHeader = () => {
    return (
        <div className={cn("flex items-center px-3 pt-4 pb-6 @md:px-6 xshort:pt-3 xshort:pb-3", SHOW_HEADER_ACTIONS ? "justify-between" : "justify-center")}>
            {SHOW_HEADER_ACTIONS && <IconButton icon={Menu} label="Menu" />}

            <h1 className="text-xl font-mono tracking-widest text-ink">MESSAGES</h1>

            {SHOW_HEADER_ACTIONS && <IconButton icon={Settings} label="Settings" />}
        </div>
    )
}

export default MessagesHeader
