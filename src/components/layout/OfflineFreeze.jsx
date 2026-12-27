import { useLayoutEffect, useRef, useState } from "react"
import { RotateCw, WifiOff } from "lucide-react"
import Button from "../common/Button"
import StatusPanel from "../common/StatusPanel"
import useOfflineFreeze from "../../hooks/useOfflineFreeze"

// A modal <dialog> makes everything behind it unclickable and out of the keyboard's reach, above all other layers.
// The page stays mounted underneath, so typed text is kept
const OfflineDialog = ({ onRetry }) => {
    const ref = useRef(null)
    const [checking, setChecking] = useState(false)

    // A layout effect: it cleans up while the dialog is still in the page, so closing it can give focus back
    useLayoutEffect(() => {
        const dialog = ref.current
        dialog.showModal()

        // Keys stop here. Escape must not close this, nor an edit dialog underneath (its text would be lost)
        const keepKeys = (e) => {
            e.stopPropagation()
            if (e.key === "Escape") e.preventDefault()
        }
        window.addEventListener("keydown", keepKeys, true)

        return () => {
            window.removeEventListener("keydown", keepKeys, true)
            dialog.close() // puts focus back where it was
        }
    }, [])

    const handleRetry = async () => {
        setChecking(true)
        // A refused connection fails at once, so keep "Checking…" long enough to be seen
        await Promise.all([onRetry(), new Promise((resolve) => setTimeout(resolve, 600))])
        setChecking(false)
    }

    return (
        <dialog ref={ref} role="alertdialog" aria-labelledby="offline-title" aria-describedby="offline-message"
            onCancel={(e) => e.preventDefault()}
            onClose={(e) => { if (e.currentTarget.isConnected) e.currentTarget.showModal() }} // Browsers may close it on a second Escape
            className="fixed inset-0 size-full max-h-none max-w-none bg-ink/40 page-x backdrop-blur-[2px] backdrop:bg-transparent open:grid open:place-items-center">
            <StatusPanel titleAs="h2" className="shadow-none" title={<span id="offline-title">You're offline</span>}
                icon={<WifiOff className="size-8 text-muted" strokeWidth={1.75} aria-hidden="true" />}
                message={<span id="offline-message">We can't reach Barta. This closes by itself once the connection is back, and what you typed stays.</span>}>
                <Button icon={RotateCw} full disabled={checking} onClick={handleRetry}>{checking ? "Checking…" : "Retry"}</Button>
            </StatusPanel>
        </dialog>
    )
}

const OfflineFreeze = () => {
    const { offline, check } = useOfflineFreeze()
    return offline ? <OfflineDialog onRetry={check} /> : null
}

export default OfflineFreeze
