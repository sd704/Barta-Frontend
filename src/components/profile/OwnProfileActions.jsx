import { Settings, Share2, Info } from 'lucide-react'
import ProfileHeaderButton from '../userProfile/ProfileHeaderButton'

// Info opens /profile/info, share copies the profile link, settings is a placeholder
const OwnProfileActions = ({ onInfo, onSettings, onShare }) => {
    return (
        <>
            <ProfileHeaderButton icon={Info} label="Profile Info" onClickAction={onInfo} />
            <ProfileHeaderButton icon={Settings} label="Settings" onClickAction={onSettings} />
            <ProfileHeaderButton icon={Share2} label="Share Profile" onClickAction={onShare} />
        </>
    )
}

export default OwnProfileActions
