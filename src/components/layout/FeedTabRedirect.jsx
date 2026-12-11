import { Navigate, useParams } from "react-router-dom"

// Feed tabs used to be paths (/feed/discover), they are hashes now (/feed#discover)
const FeedTabRedirect = () => {
    const { tab } = useParams()
    return <Navigate to={{ pathname: "/feed", hash: `#${tab}` }} replace />
}

export default FeedTabRedirect
