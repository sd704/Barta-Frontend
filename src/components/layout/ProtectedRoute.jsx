import { Navigate, Outlet } from "react-router-dom"
import { useGetLoggedInUserQuery } from "../../redux/api/userApi"

const ProtectedRoute = ({ children }) => {
    const { data: loggedInUser, isLoading } = useGetLoggedInUserQuery()
    if (isLoading) return null

    if (!loggedInUser?._id) {
        // Logged-out visitors land on the landing page, its Sign in button leads to /auth#login
        return <Navigate to="/" replace />
    }

    // return children
    return <Outlet />
}

export default ProtectedRoute