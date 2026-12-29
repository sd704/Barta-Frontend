import { useInsertionEffect, useLayoutEffect, useRef } from "react"

const FOCUSABLE = "a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]"
const focusableIn = (panel) => [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0)

// The page scrolls again once the last open popup closes
let openCount = 0
const lockPageScroll = () => {
    const { style, clientWidth } = document.documentElement
    if (openCount++ === 0) {
        if (window.innerWidth > clientWidth) style.scrollbarGutter = "stable" // the page must not jump sideways when its scrollbar goes
        style.overflow = "hidden"
    }
    return () => {
        if (--openCount > 0) return
        style.overflow = ""
        style.scrollbarGutter = ""
    }
}

// Panels of the open popups, the last one is on top. Only that one answers Tab and Escape
const stack = []
export const isTopModal = (panel) => stack.at(-1) === panel

// Not when something outside the popup has taken the focus on purpose
const returnFocus = (panel, opener) => {
    const current = document.activeElement
    if (current === document.body || panel?.contains(current)) opener?.focus({ preventScroll: true })
}

// Keyboard focus for a popup: moves in when it opens, stays inside with Tab, returns to the opener on closing.
// Also stops the page behind from scrolling. Put the returned ref on the panel, with tabIndex={-1}
const useModalFocus = (open) => {
    const panelRef = useRef(null)
    const openerRef = useRef(null)

    // An insertion effect runs before autoFocus inside the popup takes the focus away from the opener
    useInsertionEffect(() => {
        if (open) openerRef.current = document.activeElement
    }, [open])

    useLayoutEffect(() => {
        const panel = panelRef.current
        if (!open) return returnFocus(panel, openerRef.current) // the panel is still there, animating out
        if (!panel) return

        // autoFocus may have chosen a button already
        if (!panel.contains(document.activeElement)) panel.focus({ preventScroll: true })
        const unlock = lockPageScroll()
        stack.push(panel)

        const keepTabInside = (e) => {
            if (e.key !== "Tab" || !isTopModal(panel)) return
            const items = focusableIn(panel)
            const current = document.activeElement
            const side = e.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING
            if (panel.contains(current) && items.some((el) => current.compareDocumentPosition(el) & side)) return // the browser finds the next one
            e.preventDefault()
            const target = (e.shiftKey ? items.at(-1) : items[0]) ?? panel
            target.focus()
        }
        window.addEventListener("keydown", keepTabInside)

        return () => {
            window.removeEventListener("keydown", keepTabInside)
            stack.splice(stack.indexOf(panel), 1)
            unlock()
            returnFocus(panel, openerRef.current) // for a popup removed while open. On a normal close React undoes this, so it is done again above
        }
    }, [open])

    return panelRef
}

export default useModalFocus
