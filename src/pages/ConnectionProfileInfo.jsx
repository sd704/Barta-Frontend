import { Navigate } from 'react-router-dom'
import useConnectionProfile from "../hooks/useConnectionProfile"
import UserNotFound from '../components/userProfile/UserNotFound'
import PageLoader from '../components/common/PageLoader'
import ProfileLayout from "../components/userProfile/ProfileLayout"
import ProfileInfoForm from "../components/userProfile/ProfileInfoForm"

const ConnectionProfileInfo = () => {
  const { person, isSelf, loading, notFound } = useConnectionProfile()

  if (isSelf) return <Navigate to="/profile/info" replace />
  if (loading) return (<PageLoader />)
  if (notFound) return (<UserNotFound />)

  return (
    <ProfileLayout width="unit-1">
      <ProfileInfoForm user={person} isEditAllowed={false} />
    </ProfileLayout>
  )
}

export default ConnectionProfileInfo
