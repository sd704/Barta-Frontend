// Mono uppercase label wrapping a neumorphic control (InputBox, InputSelect, InputTextArea)
const InputFrame = ({ label, children }) => {
    return (
        <div className="w-full p-2">
            <label className="block text-xs font-mono tracking-widest text-zinc-500 uppercase">{label}
                <div className="relative rounded-xl">{children}</div>
            </label>
        </div>
    )
}

export default InputFrame
