import { useEffect, useRef, useState } from "react"
import { useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { Check, Info, Trash2, TriangleAlert, X } from "lucide-react"
import Button from "../components/common/Button"
import { Field, Input } from "../components/common/Field"
import StatusScreen from "../components/common/StatusScreen"
import baseApi from "../redux/api/baseApi"
import { useDeleteAccountMutation } from "../redux/api/userApi"
import { clearPresence } from "../redux/presenceSlice"
import { getSocket } from "../utils/socket"
import { apiErrorMessage } from "../utils/apiError"

const CONFIRM_WORD = "DELETE"

// Mirrors what the server's account cleanup does, so the page never promises more or less than really happens
const DELETED = [
    { title: "Your profile", text: "Your name, email, picture and bio." },
    { title: "Your journals", text: "Every journal you wrote, with its entries and chapters, and all the comments, likes and bookmarks on them. Nobody can read them any more." },
    { title: "Your likes and bookmarks", text: "The ones you gave other people's entries. Their counts go down by one." },
    { title: "Your follows", text: "Who you follow, who follows you, and any pending follow requests." },
    { title: "Connections and blocks", text: "Your connections, pending requests and block list entries." },
    { title: "Subscriptions", text: "The ones you hold, and the ones others hold to your journals." },
    { title: "Notifications", text: "Yours, and any about you or your journals." },
    { title: "Empty chats", text: "A chat is removed once nobody left in it has an account." },
]

const KEPT = [
    { title: "Comments on other people's journals", text: "They stay, shown as \"Deleted User\" with no profile to open. They go if that journal is deleted." },
    { title: "Chats with people who still have an account", text: "The messages stay in their inbox, and you appear as \"Unknown User\"." },
]

const clearSession = (dispatch) => {
    dispatch(baseApi.util.resetApiState())
    dispatch(clearPresence())
}

const Item = ({ icon: Icon, tone, title, children }) => (
    <li className="flex gap-3">
        <Icon className={`mt-0.5 size-4 shrink-0 ${tone}`} aria-hidden="true" />
        <p className="font-sans text-sm leading-relaxed tracking-normal text-muted">
            <span className="block font-medium text-ink">{title}</span>{children}
        </p>
    </li>
)

const Section = ({ title, icon, tone, items }) => (
    <section>
        <h2 className="micro mb-3">{title}</h2>
        <ul className="space-y-3">
            {items.map(i => <Item key={i.title} icon={icon} tone={tone} title={i.title}>{i.text}</Item>)}
        </ul>
    </section>
)

const DeleteAccount = () => {
    const dispatch = useDispatch()
    const [deleteAccount, { isLoading }] = useDeleteAccountMutation()
    const [typed, setTyped] = useState("")
    const [error, setError] = useState("")
    const [deleted, setDeleted] = useState(false)
    const deletedRef = useRef(false)
    const ready = typed.trim().toUpperCase() === CONFIRM_WORD

    // The session is cleared only when the user leaves the "deleted" screen; clearing it earlier would
    // bounce them to the landing page before they see it. Covers leaving by any route (e.g. back button).
    useEffect(() => () => { if (deletedRef.current) clearSession(dispatch) }, [dispatch])

    const handleDelete = async () => {
        if (!ready || isLoading) return
        setError("")
        try {
            await deleteAccount().unwrap()
            deletedRef.current = true
            // The server keeps an open socket for a deleted account, and this page stays mounted until the user leaves.
            // Close it now so the deleted account stops getting and sending realtime events.
            getSocket().disconnect()
            setDeleted(true)
        } catch (e) {
            console.error(e)
            setError(apiErrorMessage(e, "Couldn't delete your account. Please try again."))
        }
    }

    const handleLeave = () => {
        deletedRef.current = false // already clearing; skip the unmount cleanup
        clearSession(dispatch)
    }

    // Fixed overlay: the side rail and tab bar can't be used once the account is gone
    if (deleted) return (
        <div className="canvas-grid fixed inset-0 z-50">
            <StatusScreen icon={<Check className="size-8 text-success" strokeWidth={1.75} aria-hidden="true" />} title="Account Deleted"
                message={<>Your account and everything tied to it has been removed.<br />We're sorry to see you go.</>}>
                <Button full onClick={handleLeave}>Back to Barta</Button>
            </StatusScreen>
        </div>
    )

    return (
        <StatusScreen panelClassName="max-w-xl" icon={<TriangleAlert className="size-8 text-danger" strokeWidth={1.75} aria-hidden="true" />}
            title="Delete Account?"
            message={<span className="text-danger-strong">This permanently deletes your account and what you've made on Barta. It can't be undone.</span>}>
            <div className="space-y-7 pb-1 text-left">
                <Section title="What gets deleted" icon={X} tone="text-danger" items={DELETED} />
                <Section title="What stays" icon={Check} tone="text-success" items={KEPT} />
                <section>
                    <h2 className="micro mb-3">Good to know</h2>
                    <ul className="space-y-3">
                        <Item icon={Info} tone="text-muted" title="Deleted accounts can't be recovered">You're signed out straight away, on every device.</Item>
                        <Item icon={Info} tone="text-muted" title="You can sign up again later">A new account starts empty.</Item>
                        <Item icon={Info} tone="text-muted" title="Just taking a break?">
                            You can <Link to="/logout" className="text-ink underline underline-offset-2 hover:text-accent">log out</Link> instead and come back whenever you like.
                        </Item>
                    </ul>
                </section>
                <Field label={`Type ${CONFIRM_WORD} to confirm`} htmlFor="delete-confirm" error={error}>
                    <Input id="delete-confirm" value={typed} placeholder={CONFIRM_WORD} autoComplete="off" autoCapitalize="characters" spellCheck={false}
                        onChange={e => setTyped(e.target.value)} onKeyDown={e => { if (e.key === "Enter") handleDelete() }} />
                </Field>
            </div>
            <Button variant="danger" icon={Trash2} full disabled={!ready || isLoading} onClick={handleDelete}>
                {isLoading ? "Deleting…" : "Delete My Account"}
            </Button>
            <Button variant="ghost" to="/settings" full>Keep My Account</Button>
        </StatusScreen>
    )
}

export default DeleteAccount
