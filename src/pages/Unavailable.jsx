import { useEffect } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { RotateCw, ServerCrash, WifiOff } from "lucide-react"
import Button from "../components/common/Button"
import StatusScreen from "../components/common/StatusScreen"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import { isNoAnswer, isUnauthorized } from "../utils/apiError"

const HOME = "/messages"

// Only a path inside the app. "//site.com" and "/\site.com" would be read as another website
const insidePath = (path) => (typeof path === "string" && /^\/(?![/\\])/.test(path)) ? path : HOME

// Public retry page: ProtectedRoute sends people here when the login check fails with anything but a 401
const Unavailable = () => {
    const { state } = useLocation()
    const { data: user, error, isFetching, refetch } = useGetLoggedInUserQuery()
    const noAnswer = isNoAnswer(error)

    // Try again by itself when the browser is back online
    useEffect(() => {
        if (!noAnswer) return
        window.addEventListener("online", refetch)
        return () => window.removeEventListener("online", refetch)
    }, [noAnswer, refetch])

    if (user?._id) return <Navigate to={insidePath(state?.from)} replace />
    if (isUnauthorized(error)) return <Navigate to="/" replace />

    const Icon = noAnswer ? WifiOff : ServerCrash

    return (
        <main className="canvas-grid">
            <StatusScreen icon={<Icon className="size-8 text-muted" strokeWidth={1.75} aria-hidden="true" />}
                title={noAnswer ? "Can't connect" : "Something went wrong"}
                message={noAnswer
                    ? <>We can't reach Barta right now.<br />Check your internet connection and try again.</>
                    : <>Barta has a problem on its side.<br />Try again in a moment.</>}>
                <Button icon={RotateCw} full disabled={isFetching} onClick={refetch}>{isFetching ? "Retrying…" : "Retry"}</Button>
            </StatusScreen>
        </main>
    )
}

export default Unavailable
