import RaisedPanel from '../common/RaisedPanel'
import ProfileAvatar from './ProfileAvatar'
import ProfileStats from './ProfileStats'

// Raised card: picture, name + about, action buttons top right, description and stats (stacked when the card is narrow)
const ProfileHeader = ({ fullName, about, description, pfp, actions }) => {
    return (
        <RaisedPanel className="@container px-6 medium:px-12">
            <div className="flex flex-col @xl:flex-row items-start @xl:items-center gap-8">
                <ProfileAvatar src={pfp} />

                <div className="w-full min-w-0 flex-1">
                    <div className="flex flex-col @xl:flex-row @xl:items-center justify-between gap-4 mb-4">
                        <div className="min-w-0">
                            <h1 className="text-ink mb-1 font-mono wrap-break-word">{fullName}</h1>
                            <p className="text-muted text-sm font-mono wrap-break-word">{about}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">{actions}</div>
                    </div>

                    <p className="text-ink-2 mb-6 max-w-2xl leading-relaxed whitespace-pre-line wrap-break-word">{description}</p>

                    <ProfileStats />
                </div>
            </div>
        </RaisedPanel>
    )
}

export default ProfileHeader
