import { UserX } from "lucide-react"
import StatusPanel from "../common/StatusPanel"

// Shown in the chat viewport when the person doesn't exist and there is no history
const ChatUserNotFound = () => {
    return (
        <div className="grid size-full place-items-center">
            <StatusPanel icon={<UserX className="size-8 text-ink-2" strokeWidth={1.5} aria-hidden="true" />} title="User Not Found!"
                message="The profile you're looking for doesn't exist or may have been removed." />
        </div>
    )
}

export default ChatUserNotFound
