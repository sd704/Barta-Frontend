import { useLocation, useNavigate } from "react-router-dom"

// The open image lives in the history state, not in the address: { src, alt }.
// Opening adds a step with the same address, so the Back button closes the preview and stays on the page
const useImagePreview = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const openImage = (image) => {
        if (window.history.state?.usr?.image) return // the second click of a double click
        navigate(location, { state: { ...location.state, image } }) // keep the state, the page's back link is in it
    }

    return { image: location.state?.image, openImage, closeImage: () => navigate(-1) }
}

export default useImagePreview
