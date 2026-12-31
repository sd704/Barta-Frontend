import { useEffect } from "react"
import useToast from "../../hooks/useToast"
import { getSocket } from "../../utils/socket"
import { toNotification, toastText } from "../../utils/notificationAdapters"

// At the top, so it never covers a page's own toast or the chat input at the bottom
const POSITION = "fixed inset-x-4 top-[max(1rem,env(safe-area-inset-top))] z-60 flex flex-col-reverse gap-3 medium:left-auto medium:right-6 medium:w-96"
const SHOWN_MS = 5000

// Pop-up for a notification that arrives while the app is open. A changed row (notification:update) never shows one.
// The lists and the unread dot are updated by useSocket, whether this is enabled or not.
const NotificationToasts = ({ enabled }) => {
    const { ToastComponent, triggerToast } = useToast(POSITION)

    useEffect(() => {
        if (!enabled) return

        const socket = getSocket()
        const show = ({ notification }) => {
            if (!notification) return
            const n = toNotification(notification)
            const who = n.people[0] ?? n.from // a grouped row has a list of people
            triggerToast({ hasPfp: Boolean(who.avatar), pfp: who.avatar, text: toastText(n), addCloseBtn: true }, SHOWN_MS)
        }
        socket.on("notification:new", show)
        return () => { socket.off("notification:new", show) }
        // triggerToast only uses state setters, so the first one stays good
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled])

    return ToastComponent
}

export default NotificationToasts
