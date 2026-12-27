import { useParams } from "react-router-dom"
import { useGetLoggedInUserQuery, useGetUserByIdQuery } from "../redux/api/userApi"
import { isNotFound } from "../utils/apiError"

// Person behind /people/:uid. isSelf means the uid is the logged-in user (the caller redirects to /profile)
const useConnectionProfile = () => {
    const { uid } = useParams()
    const { data: loggedInUser } = useGetLoggedInUserQuery()
    const isSelf = uid === loggedInUser?._id

    // currentData, not data: data can still be the previous person after the uid changes
    const { currentData: person, error, isSuccess, isFetching, refetch } = useGetUserByIdQuery(uid, {
        skip: !uid || !loggedInUser || isSelf
    })

    return {
        uid,
        loggedInUser,
        person,
        isSelf,
        loading: isFetching && !person && !error,
        notFound: isNotFound(error) || (isSuccess && !person),
        failed: Boolean(error) && !person, // A person who is already loaded stays when a refresh fails
        retrying: isFetching,
        retry: refetch,
    }
}

export default useConnectionProfile
