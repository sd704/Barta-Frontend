import { MessageCircle, Info } from 'lucide-react'
import ProfileHeaderButton from '../userProfile/ProfileHeaderButton'

// Connection status button (Connect / Accept / Pending / Connected / Blocked), message and info
const ConnectionProfileActions = ({ statusText, isAccent, statusDisabled, onStatus, onMessage, onInfo }) => {
    return (
        <>
            <ProfileHeaderButton variant={isAccent ? 'accent' : 'default'} disabled={statusDisabled} onClickAction={onStatus}>
                {statusText}
            </ProfileHeaderButton>
            <ProfileHeaderButton variant='default' onClickAction={onMessage}><MessageCircle size={18} /></ProfileHeaderButton>
            <ProfileHeaderButton variant='default' onClickAction={onInfo}><Info size={18} /></ProfileHeaderButton>
        </>
    )
}

export default ConnectionProfileActions
