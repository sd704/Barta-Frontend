import { useSyncExternalStore } from "react"

// Live result of a CSS media query; only layout templates should need this
const useMediaQuery = (query) => {
    return useSyncExternalStore(
        (onChange) => {
            const mql = window.matchMedia(query)
            mql.addEventListener("change", onChange)
            return () => mql.removeEventListener("change", onChange)
        },
        () => window.matchMedia(query).matches,
        () => false,
    )
}

// Same values as the breakpoints in tokens.css
export const COMPACT = "(width < 37.5rem)"
export const BELOW_EXPANDED = "(width < 56.25rem)"
export const BELOW_LARGE = "(width < 75rem)"
export const XSHORT = "(max-height: 30rem)"

export default useMediaQuery
