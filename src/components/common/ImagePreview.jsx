import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import useImagePreview from "../../hooks/useImagePreview"
import IconButton from "./IconButton"
import Modal from "./Modal"

// The popup for an image in an entry's text, as large as the screen allows but never beyond its real size.
// Render it once per page. MarkdownBody's onImageOpen opens it
const ImagePreview = () => {
    const { image, closeImage } = useImagePreview()

    // Going back takes a moment. A second Escape or click meanwhile would leave the page
    const closing = useRef(false)
    useEffect(() => { closing.current = false }, [image])
    const close = () => {
        if (closing.current) return
        closing.current = true
        closeImage()
    }

    return (
        <Modal open={Boolean(image)} onClose={close} title={image?.alt || "Image"} bare className="h-[calc(100dvh-2rem)] grid-cols-1">
            <img src={image?.src} alt={image?.alt} className="max-h-[calc(100dvh-2rem)] max-w-full rounded-2xl" />
            <IconButton icon={X} label="Close" variant="plain" size="lg" autoFocus onClick={close} className="absolute right-0 top-[env(safe-area-inset-top)]" />
        </Modal>
    )
}

export default ImagePreview
