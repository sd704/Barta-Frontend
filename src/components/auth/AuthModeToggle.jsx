import ModeSwitch from "./ModeSwitch"

// "NEW USER" (signup) / "EXISTING USER" (login) switch
const AuthModeToggle = ({ isSignup, onToggle }) => {
    return (
        <div className="mb-8 flex justify-center short:mb-4">
            <div className="flex flex-col items-center gap-2 short:flex-row short:gap-3">
                <div className="font-mono text-xs tracking-wider text-faint">{isSignup ? "NEW USER" : "EXISTING USER"}</div>
                <ModeSwitch isOn={isSignup} onToggle={onToggle} />
            </div>
        </div>
    )
}

export default AuthModeToggle
