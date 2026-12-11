import { Settings, ExternalLink, Info } from 'lucide-react'
import ProfileHeaderButton from '../userProfile/ProfileHeaderButton'

// Info opens /profile/info; settings and external link are placeholders
const OwnProfileActions = ({ onInfo }) => {
    return (
        <>
            <ProfileHeaderButton variant='default' onClickAction={onInfo}><Info size={18} /></ProfileHeaderButton>
            <ProfileHeaderButton variant='default' onClickAction={() => { }}><Settings size={18} /></ProfileHeaderButton>
            <ProfileHeaderButton variant='default' onClickAction={() => { }}><ExternalLink size={18} /></ProfileHeaderButton>
        </>
    )
}

export default OwnProfileActions
