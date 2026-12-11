import { useParams } from "react-router-dom"
import { useGetLoggedInUserQuery, useGetUserByIdQuery } from "../redux/api/userApi"

// Person behind /people/:uid. isSelf means the uid is the logged-in user (the caller redirects to /profile)
const useConnectionProfile = () => {
    const { uid } = useParams()
    const { data: loggedInUser } = useGetLoggedInUserQuery()
    const isSelf = uid === loggedInUser?._id

    const { data: person, isLoading, isError, isSuccess, isFetching } = useGetUserByIdQuery(uid, {
        skip: !uid || !loggedInUser || isSelf
    })

    return {
        uid,
        loggedInUser,
        person,
        isSelf,
        loading: isLoading || (isFetching && !person),
        notFound: isError || (isSuccess && !person),
    }
}

export default useConnectionProfile
