// Pressed-in circle holding a large icon, top of a status panel
const InsetIconCircle = ({ children }) => {
    return (
        <div className="mb-8 flex justify-center">
            <div className="grid size-20 place-items-center rounded-full shadow-inset-deep">
                {children}
            </div>
        </div>
    )
}

export default InsetIconCircle
