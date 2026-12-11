import ProfileInfoForm from "../components/userProfile/ProfileInfoForm"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"

const ProfileInfo = () => {
    const { data: loggedInUser } = useGetLoggedInUserQuery()

    return (
        <ProfileInfoForm user={loggedInUser} isEditAllowed={true} />
    )
}

export default ProfileInfo