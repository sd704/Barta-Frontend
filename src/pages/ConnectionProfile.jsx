import { useState } from 'react'
import { Navigate, useNavigate, useLocation } from 'react-router-dom'
import useConnectionProfile from "../hooks/useConnectionProfile"
import ProfileLayout from '../components/userProfile/ProfileLayout'
import ProfileHeader from '../components/userProfile/ProfileHeader'
import PostViewTabs from '../components/userProfile/PostViewTabs'
import PostGrid from '../components/userProfile/PostGrid'
import UserNotFound from '../components/userProfile/UserNotFound'
import ConnectionProfileActions from '../components/connectionProfile/ConnectionProfileActions'
import POSTDATA from "../mockData/posts"
import LoadingDots from '../components/common/LoadingDots'
import useConnectionActions from '../hooks/useConnectionActions'
import { CONNECTION_ACTIONS } from '../utils/connectionConfig'
import useToast from "../hooks/useToast"

const getStatusButtonText = (person, loggedInUser) => {
    if (!person?.connectionData) return ""

    const { status, blockedByMe, senderId } = person.connectionData

    if (blockedByMe) return "Blocked"
    if (status === "interested") return senderId === loggedInUser?._id ? "Pending" : "Accept"
    if (status === "accepted") return "Connected"
    return "Connect"
}

const ConnectionProfile = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { ToastComponent, triggerToast } = useToast()
    const [activeTab, setActiveTab] = useState('grid')

    const { uid, loggedInUser, person, isSelf, loading, notFound } = useConnectionProfile()

    const statusButtonText = getStatusButtonText(person, loggedInUser)
    const isAccent = ["Connect", "Accept"].includes(statusButtonText)

    const { sendRequest, isLoading: isRequestLoading } = useConnectionActions(triggerToast)

    const handleClick = () => {
        if (isAccent) {
            const action = CONNECTION_ACTIONS[statusButtonText.toLowerCase()]
            sendRequest(null, person, action)
        }
    }

    const handleMsgOnClickToast = () => {
        if (statusButtonText === "Connected") {
            navigate(`/messages/${uid}`)
            return
        }

        let text

        switch (statusButtonText) {
            case "Blocked": text = `Unblock ${person?.firstName} to start chatting.`;
                break
            case "Pending": text = `Waiting for ${person?.firstName} to accept your request.`;
                break
            default: text = `Connect with ${person?.firstName} to start chatting.`;
        }

        triggerToast({ showPfp: false, text, })
    }

    if (isSelf) return <Navigate to="/profile" replace />

    if (loading) return (<LoadingDots />)
    // if (notFound || person?.connectionData?.blockedMe) return (<UserNotFound />)
    if (notFound) return (<UserNotFound />)
    return (
        <ProfileLayout hideScrollbar>
            <ProfileHeader fullName={person?.fullName} about={person?.about} description={person?.description} pfp={person?.pfp}
                actions={<ConnectionProfileActions statusText={statusButtonText} isAccent={isAccent} statusDisabled={isRequestLoading(person._id)}
                    onStatus={handleClick} onMessage={handleMsgOnClickToast} onInfo={() => navigate(location.pathname + "/info")} />} />
            <PostViewTabs view={activeTab} onChange={setActiveTab} />
            <PostGrid posts={POSTDATA} />
            {ToastComponent}
        </ProfileLayout>
    )
}

export default ConnectionProfile