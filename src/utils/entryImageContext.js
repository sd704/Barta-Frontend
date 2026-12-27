import { createContext } from "react"

// onOpen({ src, alt }): images open a preview. Without it (editor preview, landing page, an image inside a link) they are plain images
export const EntryImageContext = createContext({ onOpen: null })
