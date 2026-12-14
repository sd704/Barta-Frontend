import ProfileLayout from "../components/userProfile/ProfileLayout"
import ProfileInfoForm from "../components/userProfile/ProfileInfoForm"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"

const ProfileInfo = () => {
    const { data: loggedInUser } = useGetLoggedInUserQuery()

    return (
        <ProfileLayout width="unit-1">
            <ProfileInfoForm user={loggedInUser} isEditAllowed={true} />
        </ProfileLayout>
    )
}

export default ProfileInfo
