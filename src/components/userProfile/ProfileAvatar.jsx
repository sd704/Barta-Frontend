import { User } from 'lucide-react'

// Falls back to a dark circle with a user icon when there is no picture
const ProfileAvatar = ({ src }) => {
    return (
        <div className={`w-32 h-32 rounded-full overflow-hidden ring-4 ring-zinc-200 ${src ? "" : "flex items-center justify-center text-zinc-200 bg-zinc-900"}`}
            style={{ boxShadow: "8px 8px 16px rgba(0,0,0,0.4), -4px -4px 12px rgba(60,60,60,0.3), inset 1px 1px 2px rgba(255,255,255,0.1)" }}>
            {src ? <img className="w-full h-full object-cover" alt="Profile" src={src} /> : <User size={60} />}
        </div>
    )
}

export default ProfileAvatar
