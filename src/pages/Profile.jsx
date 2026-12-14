import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import ProfileLayout from '../components/userProfile/ProfileLayout'
import ProfileHeader from '../components/userProfile/ProfileHeader'
import PostViewTabs from '../components/userProfile/PostViewTabs'
import PostGrid from '../components/userProfile/PostGrid'
import OwnProfileActions from '../components/profile/OwnProfileActions'
import POSTDATA from "../mockData/posts"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"

const Profile = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { data: user } = useGetLoggedInUserQuery()
    const [activeTab, setActiveTab] = useState('grid')

    const path = location.pathname.split("/")[1]
    const fullName = path == "profile" ? user?.fullName : ""
    const pfp = path == "profile" ? user?.pfp : ""
    const about = path == "profile" ? user?.about : ""
    const description = path == "profile" ? user?.description : ""

    return (
        <ProfileLayout>
            <ProfileHeader fullName={fullName} about={about} description={description} pfp={pfp}
                actions={<OwnProfileActions onInfo={() => navigate("/profile/info")} />} />
            <section>
                <PostViewTabs view={activeTab} onChange={setActiveTab} />
                <PostGrid posts={POSTDATA} />
            </section>
        </ProfileLayout>
    )
}

export default Profile
