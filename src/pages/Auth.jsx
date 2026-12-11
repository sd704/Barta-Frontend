import { useState, useEffect } from "react"
import InputBox from "../components/common/InputBox"
import SubmitButton from "../components/common/SubmitButton"
import AuthLayout from "../components/auth/AuthLayout"
import AuthHeader from "../components/auth/AuthHeader"
import AuthModeToggle from "../components/auth/AuthModeToggle"
import RaisedCard from "../components/common/RaisedCard"
import CardStatusDots from "../components/common/CardStatusDots"
import NameFields from "../components/auth/NameFields"
import MonoErrorText from "../components/common/MonoErrorText"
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

    const [login, { isLoading: isLogginIn }] = useLoginMutation()
    const [signup, { isLoading: isSigningUp }] = useSignupMutation()
    const isProcessing = isLogginIn || isSigningUp
    const index = useCyclingIndex(isProcessing) // dots rotate while a request is in flight

    const handleSubmit = async () => {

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
            const message = err?.data?.message?.toLowerCase?.() || ''
            if (message.includes("duplicate key error")) {
                setError("User already exists!")
            } else {
                setError(err?.data?.message || "Something went wrong")
            }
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

            <RaisedCard>
                <NameFields show={isSignup} firstName={firstName} setFirstName={setFirstName} lastName={lastName} setLastName={setLastName} />
                <InputBox label="Email" type="email" value={email} onChange={setEmail} placeholder="user@domain.com" />
                <InputBox label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
                <MonoErrorText message={errorMsg} />

                <div className="pt-4">
                    <SubmitButton onClick={handleSubmit}>{isSignup ? "CREATE ACCOUNT" : "LOG IN"}</SubmitButton>
                </div>

                <CardStatusDots active={index} />
            </RaisedCard>

            <SecureConnectionBadge />
        </AuthLayout>
    )
}

export default Auth