// Pressed-in circle holding a large icon, top of a status card
const InsetIconCircle = ({ children }) => {
    return (
        <div className="mb-8 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full"
                style={{ boxShadow: "inset 4px 4px 8px #c5c5c8, inset -4px -4px 8px #ffffff" }}>
                {children}
            </div>
        </div>
    )
}

export default InsetIconCircle
