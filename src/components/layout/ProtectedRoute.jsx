import { useSelector } from "react-redux"
import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useGetLoggedInUserQuery } from "../../redux/api/userApi"
import { isUnauthorized } from "../../utils/apiError"
import OfflineFreeze from "./OfflineFreeze"

// Nothing below renders until the API has confirmed the user
const ProtectedRoute = () => {
    const { data: loggedInUser, error, isLoading } = useGetLoggedInUserQuery()
    const sessionExpired = useSelector((state) => state.session.expired)
    const { pathname, search, hash } = useLocation()

    // Checked first: a confirmed user stays on the page when a later request fails
    if (loggedInUser?._id) return <><Outlet /><OfflineFreeze /></>
    if (isLoading) return null

    if (isUnauthorized(error)) {
        // Logged-out visitors land on the landing page, its Sign in button leads to /auth#login
        return <Navigate to={sessionExpired ? "/auth#login" : "/"} replace />
    }

    // The API is down or failed, so we don't know who this is. The retry page comes back here once it does
    return <Navigate to="/unavailable" replace state={{ from: pathname + search + hash }} />
}

export default ProtectedRoute
