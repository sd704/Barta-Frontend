import { useContext, useState } from "react"
import cn from "../../utils/cn"
import { EntryImageContext } from "../../utils/entryImageContext"

// An image in an entry's text. Never cropped, enlarged or wider than the text.
// The nearest @container is as wide as the entry cover (w1), so 100cqw is w1 and 56.25cqw is the cover's height, h1 (16:9)
const EntryImage = ({ src, alt = "", title }) => {
    const { onOpen } = useContext(EntryImageContext)
    const [shape, setShape] = useState(null) // only known once the image has loaded
    if (!src) return null

    const img = <img src={src} alt={alt} title={title} loading="lazy"
        onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) => setShape(naturalHeight > naturalWidth ? "portrait" : "landscape")}
        className={cn("h-auto w-auto max-w-full rounded-2xl", shape === "portrait" ? "max-h-[100cqw]" : "max-h-[56.25cqw]")} />

    if (!onOpen) return <span className="mx-auto my-8 block w-fit max-w-full">{img}</span>

    return (
        <button type="button" disabled={!shape} onClick={() => onOpen({ src, alt })} aria-haspopup="dialog" aria-label={alt ? `View image: ${alt}` : "View image"}
            className="focus-ring mx-auto my-8 block w-fit max-w-full cursor-zoom-in rounded-2xl">
            {img}
        </button>
    )
}

export default EntryImage
