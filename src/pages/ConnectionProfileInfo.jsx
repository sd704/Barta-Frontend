import { Navigate } from 'react-router-dom'
import useConnectionProfile from "../hooks/useConnectionProfile"
import UserNotFound from '../components/userProfile/UserNotFound'
import PageLoader from '../components/common/PageLoader'
import CenteredScreen from '../components/common/CenteredScreen'
import ProfileLoadFailed from '../components/common/ProfileLoadFailed'
import ProfileLayout from "../components/userProfile/ProfileLayout"
import ProfileInfoForm from "../components/userProfile/ProfileInfoForm"

const ConnectionProfileInfo = () => {
  const { person, isSelf, loading, notFound, failed, retrying, retry } = useConnectionProfile()

  if (isSelf) return <Navigate to="/profile/info" replace />
  if (loading) return (<PageLoader />)
  if (notFound) return (<UserNotFound />)
  if (failed) return (<CenteredScreen><ProfileLoadFailed onRetry={retry} retrying={retrying} /></CenteredScreen>)

  return (
    <ProfileLayout width="unit-1">
      <ProfileInfoForm user={person} isEditAllowed={false} />
    </ProfileLayout>
  )
}

export default ConnectionProfileInfo
