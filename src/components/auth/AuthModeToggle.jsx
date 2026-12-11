import ModeSwitch from "./ModeSwitch"

// "NEW USER" (signup) / "EXISTING USER" (login) switch
const AuthModeToggle = ({ isSignup, onToggle }) => {
    return (
        <div className="flex justify-center mb-8">
            <div className="flex flex-col items-center gap-2">
                <div className="text-xs font-mono text-zinc-400 tracking-wider">{isSignup ? "NEW USER" : "EXISTING USER"}</div>
                <ModeSwitch isOn={isSignup} onToggle={onToggle} />
            </div>
        </div>
    )
}

export default AuthModeToggle
