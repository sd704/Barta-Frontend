import RaisedCard from '../common/RaisedCard'
import ProfileAvatar from './ProfileAvatar'
import ProfileStats from './ProfileStats'

// Raised card: picture, name + about, action buttons top right, description and stats
const ProfileHeader = ({ fullName, about, description, pfp, actions }) => {
    return (
        <RaisedCard dots={false} className="p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                <ProfileAvatar src={pfp} />

                <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                            <h1 className="text-zinc-900 mb-1 font-mono">{fullName}</h1>
                            <p className="text-zinc-500 text-sm font-mono">{about}</p>
                        </div>
                        <div className="flex gap-3">{actions}</div>
                    </div>

                    <p className="text-zinc-700 mb-6 max-w-2xl leading-relaxed whitespace-pre-line">{description}</p>

                    <ProfileStats />
                </div>
            </div>
        </RaisedCard>
    )
}

export default ProfileHeader
