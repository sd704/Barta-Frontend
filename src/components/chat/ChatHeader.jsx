import { ArrowLeft, Phone, Video, MoreVertical, User } from "lucide-react"
import { useNavigate } from 'react-router-dom'
import NeuIconButton from "../common/NeuIconButton"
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
        <div className="py-4 px-6 sticky top-0 z-10">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">

                    <NeuIconButton Icon={ArrowLeft} label="Back to messages" onClick={onBack} />

                    {/* Avatar and Info */}
                    {userExists && <div className={`flex items-center gap-3 flex-1 min-w-0 group ${isUnknown ? "" : "cursor-pointer"}`}
                        onClick={() => {
                            if (!isUnknown) {
                                navigate(`/people/${uid}`)
                            }
                        }}>
                        <div className="relative shrink-0">

                            {/* Avatar */}
                            <div className={`w-11 h-11 bg-zinc-200 rounded-full flex items-center justify-center overflow-hidden ${avatar ? "" : "text-orange-600"}`}
                                style={{ boxShadow: "inset 4px 4px 8px rgba(0,0,0,0.15), inset -3px -3px 6px rgba(255,255,255,0.7)" }}>
                                {avatar && <img src={avatar} alt={fullName} className="w-full h-full object-cover" />}
                                {!avatar && <User />}
                            </div>

                            {/* Online Green Dot */}
                            {isConnectionOk && isOnline && (<div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full"
                                style={{ boxShadow: "0 0 8px rgba(34,197,94,0.6), 2px 2px 4px rgba(0,0,0,0.2)" }} />
                            )}
                        </div>

                        {/* Info */}
                        <div className="min-w-0">
                            <h2 className="font-mono font-bold text-sm tracking-wider text-zinc-900 group-hover:text-orange-600 truncate">{fullName}</h2>
                            <p className="text-xs font-mono text-zinc-500">{getStatus()}</p>
                        </div>
                    </div>}

                </div>

                {/* Action Buttons */}
                {userExists && isConnectionOk && <div className="flex items-center gap-2">
                    <NeuIconButton size="sm" Icon={Phone} label="Voice call" />
                    <NeuIconButton size="sm" Icon={Video} label="Video call" />
                    <NeuIconButton size="sm" Icon={MoreVertical} label="More options" />
                </div>}
            </div>
        </div>
    )
}

export default ChatHeader