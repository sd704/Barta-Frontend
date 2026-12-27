import { useNavigate } from "react-router-dom"

// Back to the previous page of the app, or to the fallback when this page was opened directly (typed address, new tab).
// idx is the router's own count of steps inside the app, it survives a reload
const useGoBack = (fallback) => {
    const navigate = useNavigate()
    return () => window.history.state?.idx > 0 ? navigate(-1) : navigate(fallback, { replace: true })
}

export default useGoBack
