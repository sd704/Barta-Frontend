// Right-aligned red mono error line under neumorphic forms; renders nothing without a message
const MonoErrorText = ({ message }) => {
    if (!message) return null
    return <p className="pr-2 text-right text-xs font-mono tracking-widest text-red-500 uppercase">{message}</p>
}

export default MonoErrorText
