import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import Button from "../components/common/Button"
import { Field, FieldError, Input } from "../components/common/Field"
import AuthLayout from "../components/auth/AuthLayout"
import AuthHeader from "../components/auth/AuthHeader"
import AuthModeToggle from "../components/auth/AuthModeToggle"
import RaisedPanel from "../components/common/RaisedPanel"
import CardStatusDots from "../components/common/CardStatusDots"
import NameFields from "../components/auth/NameFields"
import SecureConnectionBadge from "../components/auth/SecureConnectionBadge"
import useCyclingIndex from "../hooks/useCyclingIndex"
import { validateLogin, validateSignup } from "../utils/validate"
import { useLoginMutation, useSignupMutation } from "../redux/api/userApi"

const Auth = () => {
    const initialIsSignup = window.location.hash === "#signup"
    const [isSignup, setIsSignup] = useState(initialIsSignup) // true for signup, false for login
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [errorMsg, setError] = useState(null)
    const sessionExpired = useSelector((state) => state.session.expired) // cleared by the next login or signup

    const [login, { isLoading: isLogginIn }] = useLoginMutation()
    const [signup, { isLoading: isSigningUp }] = useSignupMutation()
    const isProcessing = isLogginIn || isSigningUp
    const index = useCyclingIndex(isProcessing) // dots rotate while a request is in flight

    const handleSubmit = async (e) => {
        e.preventDefault()

        const validationError = isSignup ? validateSignup(firstName, lastName, email, password)
            : validateLogin(email, password)

        if (validationError) {
            setError(validationError)
            return
        }

        const body = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim(), password }
        // API will ignore name if its login route

        try {
            // Authentication
            const mutation = isSignup ? signup : login
            await mutation(body).unwrap() // unwrap() will throw an error if the mutation fails, so we can catch it in the catch block
            // on success, the cache is updated by the userApi
        } catch (err) {
            setError(err?.data?.message || "Something went wrong")
        }
    }

    const setAuthMode = (signup) => {
        setIsSignup(signup)
        setError(null)
        window.history.pushState(null, "", `/auth#${signup ? "signup" : "login"}`) // Update the URL hash to reflect the current mode without reloading the page
    }

    useEffect(() => {
        // Set the initial hash to "#login" if no hash is present, ensuring that the app has a default state.
        if (!window.location.hash) { window.history.replaceState(null, "", "/auth#login") }

        const handlePopState = () => setIsSignup(window.location.hash === "#signup")
        window.addEventListener("popstate", handlePopState) // Listen for back/forward navigation to update the auth mode accordingly.
        return () => { window.removeEventListener("popstate", handlePopState) }
    }, [])

    return (
        <AuthLayout>
            <AuthHeader />
            <AuthModeToggle isSignup={isSignup} onToggle={() => setAuthMode(!isSignup)} />

            <RaisedPanel className="short:py-5">
                {/* noValidate: validateLogin / validateSignup show the errors, not the browser's own bubbles */}
                <form onSubmit={handleSubmit} noValidate>
                    <div className="pt-4 short:pt-1">
                        {sessionExpired && !isSignup && <p role="status" className="mb-4 text-center font-mono text-xs leading-relaxed tracking-wide text-ink short:mb-3">Your session expired. Please log in again.</p>}
                        <NameFields show={isSignup} firstName={firstName} setFirstName={setFirstName} lastName={lastName} setLastName={setLastName} />
                        <div className="flex flex-col gap-4 short:gap-3">
                            <Field label="Email" htmlFor="Email">
                                <Input inset={false} id="Email" name="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@domain.com" />
                            </Field>
                            <Field label="Password" htmlFor="Password">
                                <Input inset={false} id="Password" name="Password" type="password" autoComplete={isSignup ? "new-password" : "current-password"}
                                    value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                            </Field>
                            {/* The rate limit messages show "Please try again in ..." on its own line */}
                            {errorMsg && <FieldError className="whitespace-pre-line">{errorMsg.replace(". Please try again", ".\nPlease try again")}</FieldError>}
                        </div>
                    </div>

                    <Button type="submit" size="lg" full disabled={isProcessing} className="mt-8 short:mt-5">{isSignup ? "CREATE ACCOUNT" : "LOG IN"}</Button>
                </form>

                <CardStatusDots active={index} />
            </RaisedPanel>

            <SecureConnectionBadge />
        </AuthLayout>
    )
}

export default Auth
