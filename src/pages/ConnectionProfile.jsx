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
import PageLoader from '../components/common/PageLoader'
import CenteredScreen from '../components/common/CenteredScreen'
import LoadFailed from '../components/common/LoadFailed'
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

    const { uid, loggedInUser, person, isSelf, loading, notFound, failed, retrying, retry } = useConnectionProfile()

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

    if (loading) return (<PageLoader />)
    // if (notFound || person?.connectionData?.blockedMe) return (<UserNotFound />)
    if (notFound) return (<UserNotFound />)
    if (failed) return (<CenteredScreen><LoadFailed title="Couldn't load this profile" onRetry={retry} retrying={retrying} /></CenteredScreen>)
    return (
        <ProfileLayout>
            <ProfileHeader fullName={person?.fullName} about={person?.about} description={person?.description} pfp={person?.pfp}
                actions={<ConnectionProfileActions statusText={statusButtonText} isAccent={isAccent} statusDisabled={isRequestLoading(person._id)}
                    onStatus={handleClick} onMessage={handleMsgOnClickToast} onInfo={() => navigate(location.pathname + "/info")} />} />
            <section>
                <PostViewTabs view={activeTab} onChange={setActiveTab} />
                <PostGrid posts={POSTDATA} />
            </section>
            {ToastComponent}
        </ProfileLayout>
    )
}

export default ConnectionProfile