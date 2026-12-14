import { User } from 'lucide-react'

// Falls back to a dark circle with a user icon when there is no picture
const ProfileAvatar = ({ src }) => {
    return (
        <div className={`size-32 shrink-0 rounded-full overflow-hidden shadow-ink ${src ? "" : "flex items-center justify-center text-page bg-ink"}`}>
            {src ? <img className="w-full h-full object-cover" alt="Profile" src={src} /> : <User size={60} />}
        </div>
    )
}

export default ProfileAvatar
