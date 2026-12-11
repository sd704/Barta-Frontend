import { Navigate } from 'react-router-dom'
import useConnectionProfile from "../hooks/useConnectionProfile"
import UserNotFound from '../components/userProfile/UserNotFound'
import LoadingDots from '../components/common/LoadingDots'
import ProfileInfoForm from "../components/userProfile/ProfileInfoForm"

const ConnectionProfileInfo = () => {
  const { person, isSelf, loading, notFound } = useConnectionProfile()

  if (isSelf) return <Navigate to="/profile/info" replace />
  if (loading) return (<LoadingDots />)
  if (notFound) return (<UserNotFound />)

  return (
    <ProfileInfoForm user={person} isEditAllowed={false} />
  )
}

export default ConnectionProfileInfo
