import { ArrowLeft, Phone, Video, MoreVertical, User } from "lucide-react"
import { useNavigate } from 'react-router-dom'
import cn from "../../utils/cn"
import IconButton from "../common/IconButton"
import getLastSeenTime from "../../utils/getLastSeenTime"

const ChatHeader = ({ userExists, isUnknown, isConnectionOk, isConnected, isBlocked, fullName, uid, isOnline, lastSeen, avatar, onBack }) => {
    const navigate = useNavigate()

    const getStatus = () => {
        if (isUnknown) return ""
        if (isBlocked) return "BLOCKED"
        if (!isConnected) return ""
        if (isOnline) return "ONLINE"
        if (lastSeen) return `Last seen ${getLastSeenTime(lastSeen)}`
        return "OFFLINE"
    }

    return (
        <div className="px-3 py-4 sticky top-0 z-10 @md:px-6 xshort:py-2">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">

                    <IconButton icon={ArrowLeft} label="Back To Inbox" onClick={onBack} className="rounded-xl" />

                    {/* Avatar and Info */}
                    {userExists && <div className={cn("flex items-center gap-3 flex-1 min-w-0 group", !isUnknown && "cursor-pointer")}
                        onClick={() => {
                            if (!isUnknown) {
                                navigate(`/people/${uid}`)
                            }
                        }}>
                        <div className="relative shrink-0">

                            {/* Avatar */}
                            <div className={cn("size-11 bg-page rounded-full shadow-inset-deep flex items-center justify-center overflow-hidden", !avatar && "text-accent")}>
                                {avatar && <img src={avatar} alt={fullName} className="size-full object-cover" />}
                                {!avatar && <User aria-hidden="true" />}
                            </div>

                            {/* Online Green Dot */}
                            {isConnectionOk && isOnline && <div className="absolute bottom-0 right-0 size-3 bg-online rounded-full shadow-glow-online" />}
                        </div>

                        {/* Info */}
                        <div className="min-w-0">
                            <h2 className="font-mono font-bold text-sm tracking-wider text-ink group-hover:text-accent truncate">{fullName}</h2>
                            <p className="text-xs font-mono text-muted truncate">{getStatus()}</p>
                        </div>
                    </div>}

                </div>

                {/* Action Buttons */}
                {userExists && isConnectionOk && <div className="flex shrink-0 items-center gap-2">
                    <IconButton size="sm" icon={Phone} label="Call" disabled className="hidden @md:inline-grid" />
                    <IconButton size="sm" icon={Video} label="Video Call" disabled className="hidden @md:inline-grid" />
                    <IconButton size="sm" icon={MoreVertical} label="More Options" disabled />
                </div>}
            </div>
        </div>
    )
}

export default ChatHeader
