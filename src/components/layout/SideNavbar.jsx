import { useEffect, useState } from 'react'
import { NavLink, Outlet, useMatch } from 'react-router-dom'
import { motion } from "motion/react"
import { Newspaper, NotebookPen, Library, Users, MessageCircle, Bell, User } from "lucide-react"
import SideNavbarButton, { NavLabel } from './SideNavbarButton'
import GridBackground from '../common/GridBackground'
import UnreadDot from '../common/UnreadDot'
import NotificationToasts from './NotificationToasts'
import useSocket from '../../hooks/useSocket'
import { useGetLoggedInUserQuery } from "../../redux/api/userApi"
import { useGetNotificationCountsQuery } from "../../redux/api/notificationApi"
import { useGetAllChatsQuery } from "../../redux/api/chatApi"
import cn from '../../utils/cn'

const navItems = [
    { route: "feed", icon: Newspaper, label: "Feed" },
    { route: "journal", icon: NotebookPen, label: "Journal" },
    { route: "library", icon: Library, label: "Library" },
    { route: "messages", icon: MessageCircle, label: "Messages" },
    { route: "people", icon: Users, label: "People" },
    { route: "notification", icon: Bell, label: "Notifications" },
    { route: "profile", icon: User, label: "Profile" },
]

// Phone bottom strip: six keys at most fit; Library is rail-only for now (Logout lives in Settings)
const STRIP = ["feed", "journal", "messages", "people", "notification", "profile"]

// Touch screens fire mouseenter on tap, so hover labels only follow a real hover pointer
const canHover = () => window.matchMedia("(hover: hover)").matches

const SideNavbar = () => {
    const { data: loggedInUser } = useGetLoggedInUserQuery()
    const loggedInUserId = loggedInUser?._id
    const pfp = loggedInUser?.pfp
    const [hovered, setHovered] = useState(false)
    const [focused, setFocused] = useState(false)
    const openPeerId = useMatch("/messages/:uid")?.params.uid
    const chatOpen = !!openPeerId

    useSocket(loggedInUserId)

    // Which keys get the unread dot. Both lists are kept up to date by the socket.
    // The open chat is being read, so it doesn't light the dot for a message that arrives in it.
    const { data: counts } = useGetNotificationCountsQuery(undefined, { skip: !loggedInUserId })
    const { data: chats } = useGetAllChatsQuery(undefined, { skip: !loggedInUserId })
    const unread = {
        notification: counts?.unread.total > 0,
        messages: Boolean(chats?.some(c => c.unread > 0 && c.peerId !== openPeerId)),
    }
    const keyLabel = ({ route, label }) => unread[route] ? `${label}, unread` : label

    // tokens.css drops --tabbar-h to 0 while a chat is open, the strip itself hides below
    useEffect(() => {
        const root = document.documentElement
        if (chatOpen) root.dataset.strip = "hidden"
        else delete root.dataset.strip
        return () => { delete root.dataset.strip }
    }, [chatOpen])

    return (
        <GridBackground>

            {/* Rail from medium up, and on phones in landscape */}
            <nav aria-label="Main" className="fixed left-0 top-0 z-40 hidden h-dvh w-(--nav-w) flex-col items-center gap-6 py-4 medium:flex short:gap-3 short:py-3 xshort:flex xshort:gap-1 xshort:py-2"
                onMouseEnter={() => canHover() && setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}>

                {/* Stands in for the Profile key, except on landscape phones where the key takes over */}
                <NavLink to="/profile" aria-label="Profile" className="shrink-0 rounded-full xshort:hidden">
                    {({ isActive }) => (
                        <div className="relative flex items-center">
                            <div className="grid size-14 place-items-center rounded-full shadow-ink short:size-10">
                                <motion.div className={`grid size-full place-items-center overflow-hidden rounded-full ${pfp ? "" : "bg-ink text-on-ink"}`}
                                    whileHover={{ rotate: [0, 360], scale: 1.2, }}
                                    transition={{ rotate: { duration: 0.3, ease: "easeInOut", }, scale: { duration: 0.2, ease: "easeInOut", }, }}>
                                    {pfp && (<img className="size-full object-cover" alt="" src={pfp} />)}
                                    {!pfp && <User className="short:size-5" aria-hidden="true" />}
                                </motion.div>
                            </div>
                            <NavLabel label="Profile" isActive={isActive} show={hovered || focused} />
                        </div>
                    )}
                </NavLink>

                {navItems.map((i, index) => <NavLink key={i.route} to={`/${i.route}`} aria-label={keyLabel(i)}
                    className={cn("shrink-0 rounded-xl", i.route === "profile" && "hidden xshort:block")}>
                    {({ isActive }) => (
                        <SideNavbarButton icon={i.icon} label={i.label} isActive={isActive} showLabel={hovered || focused} unread={unread[i.route]} index={index} />
                    )}
                </NavLink>)}
            </nav>

            {/* Bottom key strip on phones in portrait, hidden while a chat is open */}
            {!chatOpen && <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 flex h-(--tabbar-h) items-start justify-around border-t border-divider bg-page/90 px-2 pt-3 backdrop-blur safe-bottom medium:hidden xshort:hidden">
                {STRIP.map(route => {
                    const i = navItems.find(n => n.route === route)
                    return (
                        <NavLink key={route} to={`/${route}`} aria-label={keyLabel(i)} title={i.label} className="rounded-xl">
                            {({ isActive }) => route === "profile"
                                ? <StripAvatar pfp={pfp} isActive={isActive} />
                                : <StripKey icon={i.icon} isActive={isActive} unread={unread[route]} />}
                        </NavLink>
                    )
                })}
            </nav>}

            <Outlet />
            <NotificationToasts enabled={loggedInUser?.notificationToasts !== false} />
        </GridBackground>
    )
}

// Strip key: the rail key at touch size
const StripKey = ({ icon: Icon, isActive, unread }) => {
    return (
        <motion.span className={cn("grid size-11 place-items-center rounded-xl shadow-key transition-colors duration-200",
            isActive ? "bg-accent text-on-accent" : "bg-page text-muted")}
            whileTap={{ scale: 0.90 }}>
            <span className="relative">
                <Icon className="size-5" aria-hidden="true" />
                {unread && <UnreadDot onAccent={isActive} />}
            </span>
        </motion.span>
    )
}

// Profile key: a strip key, round, showing the picture when there is one
const StripAvatar = ({ pfp, isActive }) => {
    return (
        <motion.span className={cn("grid size-11 place-items-center overflow-hidden rounded-full shadow-key transition-colors duration-200",
            pfp ? (isActive && "ring-2 ring-accent ring-offset-2 ring-offset-page") : (isActive ? "bg-accent text-on-accent" : "bg-page text-muted"))}
            whileTap={{ scale: 0.90 }}>
            {pfp ? <img className="size-full object-cover" alt="" src={pfp} /> : <User className="size-5" aria-hidden="true" />}
        </motion.span>
    )
}

export default SideNavbar
