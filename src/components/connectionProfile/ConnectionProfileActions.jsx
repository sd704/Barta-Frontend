import { MessageCircle, Info } from 'lucide-react'
import ProfileHeaderButton from '../userProfile/ProfileHeaderButton'

// Connection status button (Connect / Accept / Pending / Connected / Blocked), message and info
const ConnectionProfileActions = ({ statusText, isAccent, statusDisabled, onStatus, onMessage, onInfo }) => {
    return (
        <>
            <ProfileHeaderButton variant={isAccent ? 'accent' : 'raised'} disabled={statusDisabled} onClickAction={onStatus}>
                {statusText}
            </ProfileHeaderButton>
            <ProfileHeaderButton icon={MessageCircle} label="Message" onClickAction={onMessage} />
            <ProfileHeaderButton icon={Info} label="Profile Info" onClickAction={onInfo} />
        </>
    )
}

export default ConnectionProfileActions
