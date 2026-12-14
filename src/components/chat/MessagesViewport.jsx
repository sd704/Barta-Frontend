// Scrollable area between the chat header and the input box
const MessagesViewport = ({ children }) => {
    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-4 @md:px-6 scrollbar-none">
            {children}
        </div>
    )
}

export default MessagesViewport
