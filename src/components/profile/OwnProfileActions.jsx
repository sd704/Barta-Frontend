import { Settings, ExternalLink, Info } from 'lucide-react'
import ProfileHeaderButton from '../userProfile/ProfileHeaderButton'

// Info opens /profile/info; settings and external link are placeholders
const OwnProfileActions = ({ onInfo }) => {
    return (
        <>
            <ProfileHeaderButton icon={Info} label="Profile Info" onClickAction={onInfo} />
            <ProfileHeaderButton icon={Settings} label="Settings" onClickAction={() => { }} />
            <ProfileHeaderButton icon={ExternalLink} label="More Options" onClickAction={() => { }} />
        </>
    )
}

export default OwnProfileActions
