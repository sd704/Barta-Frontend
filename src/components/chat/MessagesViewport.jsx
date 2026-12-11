// Scrollable area between the chat header and the input box
const MessagesViewport = ({ children }) => {
    return (
        <div className="flex-1 overflow-y-auto py-4 px-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {children}
        </div>
    )
}

export default MessagesViewport
