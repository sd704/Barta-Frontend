import { useCallback, useEffect, useRef, useState } from "react"
import { useDispatch } from "react-redux"
import baseApi, { endSession } from "../redux/api/baseApi"
import { BASE_URL, GET_USER } from "../utils/ApiRoutes"
import { NO_ANSWER_EVENT } from "../utils/connection"
import { getSocket } from "../utils/socket"

const GRACE_MS = 2000 // Shorter drops are not shown
const CHECK_EVERY_MS = 4000 // While frozen. The browser cannot tell when only the API is down
const CHECK_TIMEOUT_MS = 10000

// The API's status for a small request that needs a login, or null when nothing answers
const askApi = async () => {
    try {
        const res = await fetch(BASE_URL + GET_USER().url, { method: "HEAD", credentials: "include", cache: "no-store", signal: AbortSignal.timeout(CHECK_TIMEOUT_MS) })
        return res.status
    } catch {
        return null
    }
}

// offline is true while a logged-in user cannot reach the API. check() asks again now
const useOfflineFreeze = () => {
    const dispatch = useDispatch()
    const [offline, setOffline] = useState(false)
    const offlineRef = useRef(false)
    const mounted = useRef(true)
    const running = useRef(null) // one check at a time

    const freeze = useCallback((value) => {
        offlineRef.current = value
        setOffline(value)
    }, [])

    const check = useCallback(() => {
        running.current ??= askApi().then((status) => {
            running.current = null
            if (!mounted.current) return // logged out meanwhile

            if (status === null) return freeze(true)
            if (status === 401) return endSession(dispatch)

            // The server closed the socket, but this browser is still logged in (for example with a newer token)
            const socket = getSocket()
            if (!socket.active) socket.connect()
            if (!offlineRef.current) return

            freeze(false)
            // Fetch what may have been missed. Any other answer than 401 counts: an API error does not freeze
            dispatch(baseApi.util.invalidateTags(["Chats", "Notifications"]))
        })
        return running.current
    }, [dispatch, freeze])

    // Start the freeze: the browser stays offline, or a request got no answer and a second check fails too
    useEffect(() => {
        mounted.current = true
        let timer = null

        const suspect = () => {
            if (timer || offlineRef.current) return
            timer = setTimeout(() => {
                timer = null
                if (navigator.onLine) check()
                else freeze(true)
            }, GRACE_MS)
        }
        const wentOffline = () => { // count the 2 seconds from now
            clearTimeout(timer)
            timer = null
            suspect()
        }

        window.addEventListener("offline", wentOffline)
        window.addEventListener(NO_ANSWER_EVENT, suspect)
        if (!navigator.onLine) suspect()

        return () => {
            mounted.current = false
            clearTimeout(timer)
            window.removeEventListener("offline", wentOffline)
            window.removeEventListener(NO_ANSWER_EVENT, suspect)
        }
    }, [check, freeze])

    // End the freeze by itself
    useEffect(() => {
        if (!offline) return
        const timer = setInterval(() => { if (navigator.onLine) check() }, CHECK_EVERY_MS)
        window.addEventListener("online", check)
        return () => {
            clearInterval(timer)
            window.removeEventListener("online", check)
        }
    }, [offline, check])

    return { offline, check }
}

export default useOfflineFreeze
